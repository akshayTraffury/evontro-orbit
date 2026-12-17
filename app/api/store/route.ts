import {env} from 'cloudflare:workers'
import {getChatGPTUser} from '../../chatgpt-auth'
import products from '../../../catalog.json'
const all=products.flatMap(p=>p.variants.map(v=>({...v,n:p.n,title:p.title})))
function reply(data:unknown,status=200,token=''){return Response.json(data,{status,headers:{'Cache-Control':'private, no-store',...(token?{'Set-Cookie':'evt='+token+'; Max-Age=31536000; HttpOnly; Secure; Path=/; SameSite=Lax'}:{})}})}
async function identity(r:Request){
 const user=await getChatGPTUser()
 const key=r.headers.get('cookie')?.match(/(?:^|; *)evt=([a-f0-9-]{36})(?:;|$)/)?.[1]
 const token=!user&&!key?crypto.randomUUID():''
 return {owner:user?'account:'+user.userId:'guest:'+(key||token),token,name:user?.displayName||''}
}
function admin(r:Request){const secret=(env as {ADMIN_TOKEN?:string}).ADMIN_TOKEN;return !!secret&&secret.length>=24&&r.headers.get('Authorization')==='Bearer '+secret}
export async function GET(r:Request){
 const {owner,token,name}=await identity(r),db=env.DB!
 const manage=new URL(r.url).searchParams.has('manage')
 if(manage&&!admin(r))return reply({error:'Manager access required.'},403)
 const list=await (manage?db.prepare('SELECT id,details,status,tracking,created FROM orders ORDER BY created DESC LIMIT 500'):db.prepare('SELECT id,details,status,tracking,created FROM orders WHERE owner=? ORDER BY created DESC').bind(owner)).all()
 const stock=Object.fromEntries((await db.prepare('SELECT * FROM inventory').all()).results.map(o=>[o.sku,o.available]))
 return reply({name,stock,orders:list.results.map(o=>({...o,details:JSON.parse(String(o.details))}))},200,token)
}
export async function POST(r:Request){
 if(!r.headers.get('content-type')?.startsWith('application/json')||r.headers.get('sec-fetch-site')==='cross-site')return reply({error:'Invalid request.'},403)
 const db=env.DB!,body=await r.json().catch(()=>null) as Record<string,any>
 if(!body)return reply({error:'Invalid request.'},400)
 if(body.manage){
 if(!admin(r))return reply({error:'Manager access required.'},403)
 if(!['Received','Confirmed','Packed','Shipped','Delivered','Cancelled'].includes(body.status))return reply({error:'Invalid status.'},400)
 const prior=await db.prepare('SELECT * FROM orders WHERE id=?').bind(body.id).first()
 if(!prior||prior.status==='Cancelled')return reply({error:'Order unavailable.'},409)
 const batch=[]
 if(body.status==='Cancelled')for(const line of JSON.parse(String(prior.details)).items)batch.push(db.prepare("UPDATE inventory SET available=available+? WHERE sku=? AND EXISTS (SELECT 1 FROM orders WHERE id=? AND status!='Cancelled')").bind(line.qty,line.id,body.id))
 batch.push(db.prepare("UPDATE orders SET status=?,tracking=? WHERE id=? AND status!='Cancelled'").bind(body.status,String(body.tracking||'').slice(0,120),body.id))
 await db.batch(batch);return reply({ok:true})
 }
 const {owner,token}=await identity(r)
 if(!Array.isArray(body.items)||!body.items.length||body.items.length>100||!/^([a-f0-9-]{36})$/.test(body.key))return reply({error:'Invalid bag.'},400)
 const address:Record<string,string>={}
 for(const k of ['name','phone','email','street','city','region','pin']){const value=body.address?.[k];if(typeof value!=='string'||!value.trim()||value.length>220)return reply({error:'Check '+k+'.'},400);address[k]=value.trim()}
 if(!/^[6-9]\d{9}$/.test(address.phone)||!/^\S+@\S+\.\S+$/.test(address.email)||!/^([1-9]\d{5})$/.test(address.pin))return reply({error:'Check phone, email and PIN code.'},400)
 const lines=[],batch=[],seen=new Set()
 let total=0
 for(const line of body.items){
  const v=all.find(x=>x.id===line?.id)
  if(!v||seen.has(v.id)||!Number.isInteger(line.qty)||line.qty<1||line.qty>v.stock)return reply({error:'Check item quantities.'},400)
  seen.add(v.id);total+=v.price*line.qty;lines.push({...v,qty:line.qty})
  batch.push(db.prepare('INSERT OR IGNORE INTO inventory(sku,available) VALUES(?,?)').bind(v.id,v.stock),db.prepare('UPDATE inventory SET available=available-? WHERE sku=?').bind(line.qty,v.id))
 }
 if(total!==body.total)return reply({error:'Price changed. Refresh the bag.'},409)
 batch.push(db.prepare('INSERT INTO orders (id,owner,details,created,status) VALUES(?,?,?,?,?)').bind(body.key,owner,JSON.stringify({address,items:lines,total}),Date.now(),'Received'))
 try{await db.batch(batch)}catch{
 if(!await db.prepare('SELECT id FROM orders WHERE owner=? AND id=?').bind(owner,body.key).first())return reply({error:'Stock changed. Review the bag and try again.'},409)
 }
 return reply({id:body.key},200,token)
}
