'use client'
import React,{useState as state,useEffect,useRef,createContext,useContext} from 'react'
import {Menu,MapPin,UserRound,Search,ShoppingBag,X,Plus,Minus,ChevronDown,ArrowUpRight,ChevronLeft,ChevronRight,Truck,ShieldCheck,Package,Heart,Share2,Grid2X2,Trash2,Check} from 'lucide-react'
import products from '../catalog.json'
import policies from '../policies.json'
const C=createContext(null),useStore=()=>useContext(C)
const money=n=>'₹'+Number(n).toLocaleString('en-IN')
const cats={'all-products':'All Products','action-figures':'Action figures','diecast-cars':'Diecast cars','display-cases':'Display cases',lamps:'Anime lamps',keychains:'Keychains','new-in':'New arrivals','best-sellers':'Featured picks','one-piece':'One Piece','1-64':'1:64 scale','1-32':'1:32 scale','1-18':'1:18 scale','marvel':'Marvel'}
const main=Object.keys(cats).slice(0,8),pics=[73,87,51,1,103,123],tiles=['action-figures','display-cases','lamps','keychains','one-piece','diecast-cars']
const photo=(n,i=n===87?2:1)=>'/items/'+String(n).padStart(3,'0')+'-'+String(i).padStart(2,'0')+'.webp'
const find=n=>products[n-1], collection=k=>'/collections/'+k,detail=p=>'/products/'+p.slug
const wa='https://wa.me/919990200233',email='evonixtrading@gmail.com'
const names={'about-us':'About Evontro','return-policy':'Returns & refunds','terms-and-conditions':'Terms of service','shipping-policy':'Shipping policy','privacy-policy':'Privacy policy'}
const pick=[73,87,123,3,138,18,81,51,91,141,66,113,6,134,148,153]
const colors=['Black','Red','Blue','White','Green','Yellow','Silver','Orange','Pink','Grey']
const groups=[['Collectibles','action-figures','diecast-cars','display-cases'],['Accessories','lamps','keychains'],['Scale','1-64','1-32','1-18']]
const feet=[['Connect with us',['Call','tel:+919990200233'],['Text (WhatsApp)',wa],['Instagram','https://www.instagram.com/_evontro_/'],['Email','mailto:'+email]],['Order support',['Request a return',wa+'?text=I%20need%20help%20with%20a%20return'],['Refund policy','/return-policy'],['Track your order','/account'],['Shipping policy','/shipping-policy'],['FAQs','/pages/faq'],['Terms','/terms-and-conditions']],['We are Evontro',['Our story','/about-us'],['Contact us','/pages/contact'],['Collections','/collections'],['Privacy','/privacy-policy']]]
function list(k){if(k==='new-in')return [...new Set(drops.flat())].map(find)
if(k==='best-sellers')return pick.map(find)
if(k==='one-piece')return products.filter(p=>/one piece|zoro|luffy|sanji|rayleigh/i.test(p.title))
if(k==='marvel')return products.filter(p=>/iron man|deadpool|wolverine|spider.man|avengers|carnage/i.test(p.title))
if(k.startsWith('1-'))return products.filter(p=>p.title.match(new RegExp('1[: /]'+k.slice(2)+'\\b')))
return k==='all-products'?products:products.filter(p=>p.category===k)}
const match=(p,q)=>q.toLowerCase().trim().split(/\s+/).every(t=>(p.title+' '+cats[p.category]+' '+p.variants.map(v=>v.label).join(' ')+' '+p.specs.flat().join(' ')).toLowerCase().includes(t))
function Chips({links}){return <div className="chips">{links.map(k=><a key={k} href={collection(k)}>{cats[k]}</a>)}</div>}
function Heading({title,href,label='Discover more'}){return <div className="heading"><h2>{title}</h2>{href&&<a className="pill" href={href}>{label}</a>}</div>}
function Icon({label,children,...props}){return <button type="button" aria-label={label} title={label} {...props}>{children}</button>}
function MenuPanel(){const {open}=useStore();return <div className="menu">
<button className="mobile searchbar" onClick={()=>open('search')}><Search/>Type to search</button>
<div className="links">{['all-products','new-in','best-sellers','one-piece','marvel'].map(k=><a key={k} href={collection(k)}>{cats[k]}</a>)}</div>
{groups.map(([t,...keys])=><details key={t} open={typeof window!=='undefined'&&innerWidth>760}><summary>{t}</summary><Chips links={keys}/></details>)}
<details open={typeof window!=='undefined'&&innerWidth>760}><summary>Shop by colour</summary><div className="chips">{colors.map(c=><a key={c} href={'/search?q='+c}>{c}<i style={{background:c}}/></a>)}</div></details>
<div className="mobile links"><a href="/account">Account</a><a href="/pages/contact">Contact</a><a href="/about-us">Our story</a><a href="/pages/faq">Support</a><button onClick={()=>open('')}>Close</button></div></div>}
function SearchPanel(){
 const [q,Q]=state(''),r=q.trim()?products.filter(p=>match(p,q)):pick.map(find)
 return <div className="searchPanel"><form action="/search" className="searchbar"><input autoFocus name="q" placeholder="Type to search" value={q} onChange={e=>Q(e.target.value)}/><button aria-label="Submit"><Search/></button></form><div className="results"><div><h3>Popular searches</h3><div className="chips">{['Ferrari','Zoro','Luffy','Porsche','Naruto','LED'].map(t=><button key={t} onClick={()=>Q(t)}>{t}</button>)}</div></div><div><Heading title={q?r.length+' results':'Recommended for you'} href={q?'/search?q='+encodeURIComponent(q):'/collections/all-products'} label="View all"/><Grid items={r.slice(0,12)}/>{!r.length&&<p>Try a model, character or scale.</p>}</div></div></div>}
function Card({p}){
 const {open,stock,like,likes}=useStore(),v=p.variants[0],out=!p.variants.some(v=>stock(v)>0)
 return <article className="sku"><Icon className="saveIt" label={likes.includes(p.n)?"Remove from saved":"Save product"} aria-pressed={likes.includes(p.n)} onClick={()=>like(p.n)}><Heart fill={likes.includes(p.n)?"currentColor":"none"}/></Icon><a href={detail(p)} className="pic"><img loading="lazy" src={photo(p.n)} alt={p.title}/>{(out||list('new-in').includes(p))&&<span className="badge">{out?'Sold out':'New in'}</span>}</a><div className="caption"><a href={detail(p)} title={p.title}><span>{p.title}</span><strong>{money(v.price)}</strong></a><Icon label="Quick view" onClick={()=>open('quick',p)}><Plus/></Icon></div></article>}
function Grid({items,cls=''}){return <div className={'grid '+cls}>{items.map(p=><Card key={p.n} p={p}/>)}</div>}
function Shelf({id,title,items,accent=false}){
 const rail=useRef(null)
 return <section className={accent?'shelf accent':'shelf'}><Heading title={title||cats[id]} href={collection(id)}/><div className="rail" ref={rail}>{(items||list(id)).slice(0,12).map(p=><Card key={p.n} p={p}/>)}</div><div className="arrows">{[-1,1].map(d=><Icon key={d} label={d===1?'Next':'Previous'} onClick={()=>rail.current.scrollBy({left:d*(rail.current.children[1]?.offsetLeft-rail.current.children[0].offsetLeft || rail.current.clientWidth)*Math.round(rail.current.clientWidth / rail.current.children[0].offsetWidth),behavior:'smooth'})}>{d===1?<ChevronRight/>:<ChevronLeft/>}</Icon>)}</div></section>}
function Categories(){return <section><Heading title="Shop by category" href="/collections/all-products" label="View all"/><div className="tiles">{tiles.map((k,i)=><a key={k} href={collection(k)}><img loading="lazy" src={photo([73,2,6,103,138,87][i])} alt=""/><span>{cats[k]}{(i===0||i===5)&&<small>Shop now</small>}</span></a>)}</div></section>}
const cosmicNames={141:'Gojo Satoru',89:'Shelby GT500',138:'Zoro Chibi',90:'Porsche 911 GT2 RS',153:'Spider-Man',87:'Ferrari Daytona SP3',75:'Monkey D. Luffy',96:'911 GT2 RS Lime',81:'Turbo Granny',73:'Zoro Asura',98:'911 GT2 RS Yellow',136:'Zoro Chibi',69:'Bugatti Chiron',148:'Shenron',123:'Zoro Enma',67:'Shelby GT500',74:'Roronoa Zoro'}
const drops=[[141,89,138,90,153,87],[75,96,81,69,148,98],[136,67,123,87,74,89]]
const mark=<a className="race" href="/">EVONTRO<i/></a>
function OrbitHead(){
const {panel,open,qty}=useStore()
return <header className="skybar"><div>{mark}</div><nav>{['new-in','diecast-cars','action-figures'].map((k,i)=><a key={k} href={i?collection(k):'/#drops'}>{i?cats[k]:'New drops'}</a>)}</nav><div><a className="acid" href={collection('all-products')}>Shop now <ArrowUpRight/></a><Icon label="Search" onClick={()=>open(panel==='search'?'':'search')}><Search/></Icon><a className="profile" href="/account" aria-label="Account"><UserRound/></a><Icon label="Shopping bag" onClick={()=>open(panel==='bag'?'':'bag')}><ShoppingBag/>{qty>0&&<sup>{qty}</sup>}</Icon><Icon label="Menu" onClick={()=>open(panel==='menu'?'':'menu')}>{panel==='menu'?<X/>:<Menu/>}</Icon></div></header>}
function OrbitCard({n}){
const p=find(n),{open,stock}=useStore(),car=p.category==='diecast-cars'
return <article className="toy"><a href={detail(p)}><img src={photo(n)} alt={cosmicNames[n]}/><div>{cosmicNames[n]}<br/>{car?'Diecast (1:64)':'Action figure'}</div><b>{p.variants.some(v=>stock(v))?money(p.variants[0].price):'Sold out'}</b></a><Icon label={'Quick view '+cosmicNames[n]} onClick={()=>open('quick',p)}><ArrowUpRight/></Icon></article>}
function Home(){
const [page,go]=state(0),touch=useRef(null)
return <main className="cosmos">
<div className="splash"><picture><source media="(max-width:660px)" srcSet="/orbit/mobile.webp"/><img src="/orbit/orbit0.webp" fetchPriority="high" alt="Evontro Toys — purple astronaut cat and race car"/></picture>
<span className="script">New drop</span>
<div className="orbitCopy"><i/><h1>Orbit<br/>Series</h1><a href="#drops" className="acid">Shop the drop <ArrowUpRight/></a></div>
<div className="samples">{[98,141].map(n=><a key={n} href={detail(find(n))}><img src={photo(n)} alt={cosmicNames[n]}/></a>)}</div></div>
<section id="drops"><span className="script">Collection</span><h2>New drops</h2>
<div className="pager"><Icon label="Previous drop" onClick={()=>go((page+2)%3)}><ChevronLeft/></Icon>{drops.map((_,i)=><Icon label={'Drop '+(i+1)} aria-pressed={page===i} key={i} onClick={()=>go(i)}/>)}<Icon label="Next drop" onClick={()=>go((page+1)%3)}><ChevronRight/></Icon></div>
<div className="lineup" key={page} aria-live="polite" onTouchStart={e=>touch.current=e.touches[0].clientX} onTouchEnd={e=>{let dx=e.changedTouches[0].clientX-touch.current;if(Math.abs(dx)>55)go((page+(dx>0?2:1))%3)}}>{drops[page].map(n=><OrbitCard key={n} n={n}/>)}</div>
<a className="seeAll" href={collection('all-products')}>Shop all collectibles <ArrowUpRight/></a></section>
<Worlds/><Garage/><Explore/><Pair/><Support/>
</main>}
function Worlds(){
const worlds=[['action-figures',153],['diecast-cars',96],['display-cases',2],['lamps',6],['keychains',103]]
return <section className="worlds"><div className="sectionTitle"><div><span className="script">Explore</span><h2>Shop by category</h2></div><a href="/collections/all-products">Shop all <ArrowUpRight/></a></div>
<div className="planets">{worlds.map(([k,n])=><a href={collection(k)} key={k}><img loading="lazy" src={photo(n)} alt=""/><b>{cats[k]}</b><small>{list(k).length} products</small></a>)}</div></section>}
function Garage(){
const options=[[67,'Ford Mustang Shelby GT500'],[87,'Ferrari Daytona SP3'],[90,'Porsche 911 GT2 RS'],[69,'Bugatti Chiron']]
const [idx,choose]=state(0),[n,title]=options[idx],p=find(n),{open}=useStore()
return <section className="built"><div><span className="script">Diecast</span><h2>Built to<br/>scale</h2><p aria-live="polite">{title}</p><a className="acid" href={collection('diecast-cars')}>Shop diecast <ArrowUpRight/></a></div>
<div className="garage"><a className="machine" href={detail(p)}><img src={photo(n)} key={n} loading="lazy" alt={p.title}/><div><span><Package/>1:64 scale</span><span>Metal body</span><span>{money(p.variants[0].price)} <ArrowUpRight/></span></div></a>
<div className="choose">{options.map(([id,name],i)=><Icon key={id} label={name} aria-pressed={i===idx} onClick={()=>choose(i)}><img src={photo(id)} alt="" loading="lazy"/></Icon>)}<button onClick={()=>open('quick',p)}>Quick view <Plus/></button></div></div></section>}
function Explore(){
const tabs=['one-piece','marvel','action-figures','lamps','keychains']
const [k,K]=state(tabs[0])
const samples=[[73,75,138,123],[153,83,84,120],[141,81,148,136],[1,6,20,48],[103,140,145,105]]
return <section className="library"><span className="script">Collector picks</span><h2>Find your favourites</h2><div className="switches">{tabs.map(t=><button key={t} aria-pressed={t===k} onClick={()=>K(t)}>{cats[t]}</button>)}</div><Grid key={k} items={samples[tabs.indexOf(k)].map(find)}/><a className="acid" href={collection(k)}>Explore {cats[k]} <ArrowUpRight/></a></section>}
function Pair(){
const {stock,lines,addPair}=useStore(),[car,C]=state(89),[caseId,D]=state(2)
const ids=[car,caseId],vs=ids.map(n=>find(n).variants[0])
let ok=vs.every(v=>stock(v)>(lines.find(l=>l.v.id===v.id)?.q||0))
return <section className="pair">
<div><span className="script">In the garage</span><h2>Build a set</h2><p>Pair a 1:64 diecast car with a matching scale display. Choose one of each.</p></div>
<div className="pairGrid">{[[[89,90,87],['Shelby GT500','Porsche 911 GT2 RS','Ferrari Daytona SP3'],C],[[2,4,5],['My City parking lot','Street showroom 01','Street showroom 02'],D]].map(([choices,names,select],i)=><div key={i}><a href={detail(find(ids[i]))}><img loading="lazy" src={photo(ids[i])} alt={find(ids[i]).title}/></a><label>{i?'Display case':'Diecast car'} · {money(vs[i].price)}<select aria-label={i?'Display case':'Diecast car'} value={ids[i]} onChange={e=>select(Number(e.target.value))}>{choices.map((n,j)=><option value={n} key={n}>{names[j]}</option>)}</select></label></div>)}</div>
<button className="acid" disabled={!ok} onClick={()=>addPair(vs)}>{ok?'Add both · '+money(vs[0].price+vs[1].price):'Check stock or bag'} <ShoppingBag/></button></section>}
function Support(){
return <section className="helpZone"><div><span className="script">Support</span><h2>Collector FAQ</h2><a href={wa}>Chat on WhatsApp <ArrowUpRight/></a></div><div>{[
['Which scale fits my display?','A 1:64 car is one sixty-fourth of the full-size car. Match the scale on the car and display case, then check the dimensions on each product page.'],
['How can I pay?','Choose cash on delivery at checkout and pay when you receive your order.'],
['What does delivery cost?','Delivery across India is free for this collection. Contact us to confirm service to your PIN code.'],
['Where can I track an order?',<>Open <a href="/account">My orders</a> to check its status and see the tracking reference once it has been added.</>],
['How do I request a return?',<>Read the <a href="/return-policy">return policy</a> and <a href={wa}>contact Evontro</a> with your order number.</>]
].map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>}
function OrbitFoot(){
return <footer className="mission"><div className="dispatch"><div>{mark}<p>Diecast cars, action figures and display gear.</p></div><a className="acid" href={wa+'?text='+encodeURIComponent('Hi Evontro! Please sign me up for new drop alerts on WhatsApp.')}>WhatsApp drop alerts <ArrowUpRight/></a></div>
<div className="directory">{[['Shop',...main.slice(0,6).map(k=>[cats[k],collection(k)])],['My collection',['My orders','/account'],['Saved items','/account#saved'],['Shopping bag','/cart'],['New drops','/#drops']],...feet].map(([title,...links])=><div key={title}><h3>{title}</h3>{links.map(([label,url])=><a key={label} href={url}>{label}</a>)}</div>)}</div>
<div className="endline"><span>© Evontro Toys</span><span>India · INR ₹</span><button onClick={()=>window.scrollTo({top:0,behavior:'smooth'})}>Back to top ↑</button></div></footer>}
function CartPicks(){
const {lines,stock,add}=useStore()
let car=lines.some(l=>l.p.category==='diecast-cars'),choices=(car?[2,4,5]:[6,87,141,90,48]).map(find).filter(p=>!lines.some(l=>l.p.n===p.n)&&stock(p.variants[0])>0).slice(0,2)
return choices.length?<div className="extras"><h3>{car?'Display cases for 1:64 cars':'You might also like'}</h3>{choices.map(p=><div key={p.n}><a href={detail(p)}><img loading="lazy" src={photo(p.n)} alt=""/><span>{p.title.split(/ [–|]/)[0].slice(0,46)}<b>{money(p.variants[0].price)}</b></span></a><Icon label={'Add '+p.title} onClick={()=>add(p.variants[0].id)}><Plus/></Icon></div>)}</div>:null}

function Contact(){return <section className="contact"><Heading title="Contact Evontro" href={wa} label="WhatsApp ↗"/><p>Office 1112, SS Omnia, 11th Floor, Village Badha, Sector 86, Manesar, Gurugram, Haryana 122004 · <a href="https://www.google.com/maps/search/?api=1&query=SS+Omnia+Sector+86+Gurugram" target="_blank" rel="noreferrer">Get directions ↗</a></p><a href="tel:+919990200233">+91 99902 00233</a> · <a href={'mailto:'+email}>{email}</a></section>}
function Collection({id,query}){
const {stock}=useStore()
const [show,S]=state(false),[dense,D]=state(false),[sort,O]=state('Featured'),[filters,F]=state([]),[limit,L]=state(24)
let items=id==='search'?products.filter(p=>match(p,query)):list(id)
const groups={Availability:['In stock','Sold out'],Type:main.slice(1,6).map(k=>cats[k]),Scale:['1:64','1:32','1:18'],Colour:colors}
function ok(p,x){const yes=p.variants.some(v=>stock(v)>0);return x==='In stock'?yes:x==='Sold out'?!yes:groups.Type.includes(x)?x===cats[p.category]:groups.Scale.includes(x)?list(x.replace(':','-')).includes(p):match(p,x)}
items=items.filter(p=>Object.values(groups).every(g=>!g.some(x=>filters.includes(x))||g.some(x=>filters.includes(x)&&ok(p,x))))
if(sort!=='Featured')items.sort((a,b)=>sort==='Name'?a.title.localeCompare(b.title):sort==='Newest'?b.n-a.n:(a.variants[0].price-b.variants[0].price)*(sort==='Price low to high'?1:-1))
function toggle(x){F(filters.includes(x)?filters.filter(f=>f!==x):[...filters,x]);L(24)}
return <main className="inner plp"><div className="bar"><h1>{id==='search'?'Search · '+query:cats[id]}</h1><Icon label="Change grid" onClick={()=>D(!dense)}><Grid2X2/></Icon><button className="pill" onClick={()=>S(true)}>Filters {filters.length||''}</button></div><Chips links={main}/><Grid items={items.slice(0,limit)} cls={dense?'dense':''}/>{!items.length&&<p>No matching items. <button onClick={()=>F([])}>Clear filters</button> · <a href="/collections/all-products">View all</a></p>}{limit<items.length&&<button className="more pill" onClick={()=>L(limit+24)}>Show more · {limit} / {items.length}</button>}
{show&&<Overlay kind="filters" close={()=>S(false)}><div className="center">FILTER<small>{items.length} PRODUCTS</small></div>{Object.entries(groups).map(([t,vals])=><section key={t}><h3>{t}</h3><div className="chips">{vals.map(x=><button key={x} className={filters.includes(x)?'active':''} onClick={()=>toggle(x)}>{x}</button>)}</div></section>)}<label>Sort by <select value={sort} onChange={e=>O(e.target.value)}>{['Featured','Price low to high','Price high to low','Newest','Name'].map(x=><option key={x}>{x}</option>)}</select></label><div className="sticky"><button className="cta alt" onClick={()=>{F([]);O('Featured')}}>Remove all</button><button className="cta" onClick={()=>S(false)}>Apply</button></div></Overlay>}</main>}
function Product({p,quick=false}){
 const {add,stock,likes,like}=useStore()
 const [v,V]=state(p.variants.find(x=>stock(x))||p.variants[0]),[tab,T]=state(0),[pin,P]=state(''),[msg,M]=state(''),[zoom,Z]=state(null),[idx,I]=state(0),[share,U]=state('')
 const strip=useRef(null)
 const images=Array.from({length:p.images},(_,i)=>photo(p.n,p.n===87&&i<2?2-i:i+1))
 const tags=<div className="tags">{[cats[p.category],p.title.match(/1[:/]\d+/)?.[0],p.specs.find(([k])=>k==='Material')?.[1]].filter(Boolean).map(t=><span key={t}>{t}</span>)}</div>
 const gallery=<div className="media"><div className="photos" ref={strip} onScroll={e=>I(Math.min(images.length-1,Math.round(e.currentTarget.scrollLeft/(e.currentTarget.children[1]?.offsetLeft-e.currentTarget.children[0].offsetLeft||e.currentTarget.clientWidth))))}>{images.map((src,i)=><button key={i} onClick={()=>Z(i)}><img src={src} loading={i?'lazy':'eager'} alt={p.title+' '+(i+1)}/></button>)}</div>{images.length>1&&<div className="thumbs">{images.map((src,i)=><Icon key={src} label={"Photo "+(i+1)} aria-pressed={idx===i} onClick={()=>{let e=strip.current;I(i);e.scrollTo({left:e.children[i].offsetLeft-e.children[0].offsetLeft,behavior:"instant"})}}><img src={src} loading="lazy" alt=""/></Icon>)}</div>}</div>
 const info=<div className="info"><div className="box"><h1>{p.title}</h1><div className="price">{money(v.price)} {v.mrp>v.price&&<del>{money(v.mrp)}</del>}</div>{tags}<div className="variants">{p.variants.map(x=><button key={x.id} className={v.id===x.id?'active':''} disabled={!stock(x)} onClick={()=>V(x)}>{x.label}</button>)}</div>
<button className="cta" disabled={!stock(v)} onClick={()=>add(v.id)}>{stock(v)?'Add to Bag':'Sold out'}</button><div className="row"><button className="cta alt" disabled={!stock(v)} onClick={()=>add(v.id,true)}>Buy now</button><a href={wa+'?text='+encodeURIComponent('Can you confirm availability of '+p.title+' '+v.label+'?')} className="cta alt">Check availability</a></div>
{quick?<a className="all" href={detail(p)}>View full details ↗</a>:<div className="row tools"><button onClick={()=>like(p.n)}><Heart fill={likes.includes(p.n)?'currentColor':'none'}/>{likes.includes(p.n)?'Saved':'Save'}</button><button onClick={async()=>{try{await navigator.clipboard.writeText(location.href);U('Link copied')}catch{U(location.href)}}}><Share2/>{share||'Share'}</button></div>}</div>
{!quick&&<><div className="box"><form className="searchbar" onSubmit={e=>{e.preventDefault();M(/^[1-9]\d{5}$/.test(pin)?'India · Free delivery. Confirm local service with Evontro.':'Enter a valid six-digit PIN code.')}}><input inputMode="numeric" maxLength={6} value={pin} onChange={e=>P(e.target.value)} placeholder="Enter pincode"/><button>Check</button></form>{msg&&<p>{msg}</p>}<div className="benefits"><span><Truck/>Free delivery</span><span><Package/>Cash on delivery</span><span><ShieldCheck/>Order tracking</span></div></div>
<div className="box"><div className="tabs">{['Details & description','Specifications','Shipping'].map((x,i)=><button key={x} className={tab===i?'selected':''} onClick={()=>T(i)}>{x}</button>)}</div>{tab===0?p.description.split('|').map((s,i)=><p key={i}>{s.trim()}</p>):tab===1?<dl>{p.specs.map(([k,s],i)=><div key={i}><dt>{k}</dt><dd>{s}</dd></div>)}<div><dt>Product code</dt><dd>{v.id}</dd></div></dl>:<p>Free delivery within India. Dispatch and delivery times depend on availability and destination. <a href="/shipping-policy">Shipping policy ↗</a></p>}</div></>}
</div>
return <main className={quick?'quick':'inner product'}>{!quick&&<div className="crumb"><a href="/">Home</a>  ›  <a href={collection(p.category)}>{cats[p.category]}</a>  ›  {p.title}</div>}<div className="productLayout">{gallery}{info}</div>{zoom!==null&&<Overlay kind="zoom" close={()=>Z(null)}><img src={images[zoom]} alt={p.title}/>{[-1,1].map(d=><Icon label={d<0?'Previous':'Next'} key={d} onClick={()=>Z((zoom+d+p.images)%p.images)}>{d<0?<ChevronLeft/>:<ChevronRight/>}</Icon>)}</Overlay>}{!quick&&<Shelf id={p.category} title="You may also like" items={list(p.category).filter(x=>x.n!==p.n)}/>}</main>}
function Bag({full=false,checkout=false}){
const {lines,qty,set,stock,total,open}=useStore()
return <div className={full?'fullBag':'bag'}>{!lines.length?<><ShoppingBag className="bagArt"/><h2>Your bag is empty</h2><p>Find the next piece for your collection.</p><a className="shop" href={collection('all-products')}>Shop now ↗</a><h3>Products you may like</h3><div className="suggest">{pick.slice(0,5).map(n=><a key={n} href={detail(find(n))}><img src={photo(n)} alt={find(n).title}/></a>)}</div><h3>Collections</h3>{tiles.slice(0,5).map((k,i)=><a className="suggestion" href={collection(k)} key={k}><img src={photo([73,51,6,103,138][i])} alt=""/>{cats[k]}</a>)}</>:<><h2>Your bag ({qty})</h2><p className="shipMsg"><Truck/> Free delivery across India</p>{lines.map(({p,v,q})=><div className="line" key={v.id}><a href={detail(p)}><img src={photo(p.n)} alt=""/></a><div><a href={detail(p)}>{p.title}</a><small>{v.label}</small><b>{money(v.price*q)}</b>{q>stock(v)&&<p>Only {stock(v)} available</p>}<div className="counter"><Icon label="Decrease" onClick={()=>set(v.id,q-1)}><Minus/></Icon>{q}<Icon label="Increase" disabled={q>=stock(v)} onClick={()=>set(v.id,q+1)}><Plus/></Icon><Icon label="Remove" onClick={()=>set(v.id,0)}><Trash2/></Icon></div></div></div>)}
{!checkout&&<CartPicks/>}<div className="summary"><div className="between">Delivery <b>Free</b></div><div className="between">Total <b>{money(total)}</b></div><small>Inclusive of all taxes</small>{!checkout&&<><a className="cta" href="/checkout">Checkout · {money(total)}</a>{!full&&<div className="cartActions"><a href="/cart">View full bag</a><button onClick={()=>open()}>Continue shopping</button></div>}</>}</div></>}</div>}
function Checkout(){
const {lines,total,stock,finish,refresh,ready}=useStore(),[error,E]=state(''),[busy,B]=state(false),key=useRef('')
async function submit(e){e.preventDefault();if(busy)return;B(true);E('');key.current||=crypto.randomUUID()
try{let r=await fetch('/api/store',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({address:Object.fromEntries(new FormData(e.target)),items:lines.map(l=>({id:l.v.id,qty:l.q})),total,key:key.current})})
let data=await r.json();if(!r.ok)throw Error(data.error);finish(data.id)}catch(err){E(err.message);refresh();B(false)}}
return <main className="inner narrow"><h1>Checkout</h1>{lines.length?<div className="checkout"><form onSubmit={submit}><h2>Delivery address</h2>{Object.entries({name:'Full name',email:'Email',phone:'Mobile number',street:'House, street and locality',city:'City',region:'State',pin:'PIN code'}).map(([k,t])=><label key={k}>{t}<input name={k} type={k==='email'?'email':k==='phone'?'tel':'text'} required maxLength={220} pattern={k==='phone'?'[6-9][0-9]{9}':k==='pin'?'[1-9][0-9]{5}':undefined}/></label>)}<p>India · Cash on delivery</p><p>This order is saved in the private Evontro store. No payment is collected or shipment dispatched automatically.</p><label><input type="checkbox" required/> I agree to the <a href="/terms-and-conditions" target="_blank">terms</a> and <a href="/privacy-policy" target="_blank">privacy policy</a>.</label>{error&&<p role="alert">{error}</p>}<button className="cta" disabled={!ready||busy||lines.some(l=>l.q>stock(l.v))}>{busy?'Saving…':'Place order · '+money(total)}</button></form><Bag full checkout/></div>:<Bag full/>}</main>}
function Orders({admin=false}){
const {account,likes,ready}=useStore(),[orders,O]=state([]),[token,T]=state(''),[error,E]=state(''),[loaded,L]=state(false)
async function manage(e,id){e.preventDefault()
try{const headers={Authorization:'Bearer '+token,'Content-Type':'application/json'}
if(id){const res=await fetch('/api/store',{method:'POST',headers,body:JSON.stringify({...Object.fromEntries(new FormData(e.target)),manage:true,id})});if(!res.ok)throw Error('Update failed.')}
const res=await fetch('/api/store?manage=1',{headers});if(!res.ok)throw Error('Manager access requires a configured admin token.');O((await res.json()).orders);L(true);E('')}catch(err){E(err.message)}}
const rows=admin?orders:account.orders
return <main className="inner narrow"><h1>{admin?'Manage orders':account.name||'My account'}</h1>{admin?<form onSubmit={e=>manage(e)}><input type="password" placeholder="Manager token" required value={token} onChange={e=>T(e.target.value)}/><button className="pill">Load orders</button><p>{error}</p></form>:<p>{ready&&(account.name?<a href="/signout-with-chatgpt?return_to=/">Sign out</a>:<a href="/signin-with-chatgpt?return_to=/account">Sign in with ChatGPT</a>)} · Track purchases for this account or browser. <a href={wa}>Contact support ↗</a></p>}<h2>Orders</h2>{!(admin?loaded:ready)?<p>{admin?'Sign in to manage orders.':'Loading orders…'}</p>:!rows.length?<p>No orders yet. <a href="/collections/all-products">Shop now ↗</a></p>:rows.map(o=><details className="order" key={o.id} open={typeof location!=='undefined'&&location.hash==='#'+o.id}><summary>#{o.id.slice(0,8).toUpperCase()} · {new Date(o.created).toLocaleDateString('en-IN')} · {money(o.details.total)} · {o.status}</summary>{o.details.items.map(l=><p key={l.id}><a href={detail(find(l.n))}>{l.title}</a> · {l.label} × {l.qty} · {money(l.price*l.qty)}</p>)}<p>{Object.values(o.details.address).join(', ')}</p>{o.tracking&&<p>Tracking reference · {o.tracking}</p>}{admin&&o.status!=='Cancelled'&&<form onSubmit={e=>manage(e,o.id)}><select name="status" defaultValue={o.status}>{['Received','Confirmed','Packed','Shipped','Delivered','Cancelled'].map(s=><option key={s}>{s}</option>)}</select><input name="tracking" placeholder="Tracking reference" defaultValue={o.tracking||''}/><button className="pill">Update</button></form>}</details>)}{!admin&&<><h2 id="saved">Saved items</h2>{likes.length?<Grid items={likes.map(find)}/>:<p>Save products using the heart on a product page.</p>}</>}</main>}
function Overlay({kind,children,close}){
useEffect(()=>{const handler=e=>{if(e.key==='Escape'&&document.querySelectorAll('.overlay')[document.querySelectorAll('.overlay').length-1]?.classList.contains(kind)){e.stopImmediatePropagation();close()}};window.addEventListener('keydown',handler);return()=>window.removeEventListener('keydown',handler)},[close])
return <div className={'overlay '+kind} onClick={e=>{if(e.target===e.currentTarget)close()}}><aside role="dialog" aria-label={kind}>{kind!=='menu'&&<Icon label="Close" className="close" onClick={close}><X/></Icon>}{children}</aside></div>}
function Page({path,query}){
const [,section,id]=path.split('/'),p=products.find(p=>p.slug===id)
if(path==='/')return <Home/>
if(path==='/collections')return <main className="inner"><Categories/><Chips links={Object.keys(cats)}/></main>
if(section==='collections'&&cats[id])return <Collection id={id}/>
if(section==='products'&&p)return <Product p={p}/>
if(section==='search')return <Collection id="search" query={query}/>
if(section==='account'||section==='manage')return <Orders admin={section==='manage'}/>
if(section==='cart')return <main className="inner narrow"><Bag full/></main>
if(section==='checkout')return <Checkout/>
if(names[section])return <main className="inner narrow prose"><h1>{names[section]}</h1>{policies[section].split(/(?<=\.)\s+(?=[A-Z])/).map((s,i)=><p key={i}>{s}</p>)}<a href={'https://evontro.in/'+section}>View original policy or page ↗</a><Contact/></main>
if(id==='contact'||id==='store')return <main className="inner narrow"><Contact/><p>Contact the team before visiting the office.</p></main>
if(id==='faq')return <main className="inner narrow"><h1>Frequently asked questions</h1>{[['How do I choose a scale?','A 1:64 model is one sixty-fourth of the full size. Match the scale of the car to the display case.'],['What payment options are available?','This checkout supports cash on delivery in India.'],['Where is my order?','Open your account to see the latest status and tracking reference.'],['How do I request a return?','Contact Evontro with the order number and check the return policy before sending anything back.']].map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}<Contact/></main>
return <main className="inner narrow"><h1>Page unavailable</h1><a href="/">Return home ↗</a></main>}
export default function Store({initial}){
const [panel,A]=state(''),[focus,H]=state(null),[bag,B]=state({}),[likes,W]=state([]),[account,R]=state({orders:[],stock:{}}),[query,Q]=state(''),[ready,G]=state(false),[error,E]=state(''),[loaded,L]=state(false)
function open(k='',p=null){A(k);H(p)}
async function refresh(){try{let r=await fetch('/api/store',{cache:'no-store'});if(!r.ok)throw Error();R(await r.json());G(true);E('')}catch{G(false);E('Live stock is unavailable. Checkout is paused.')}}
useEffect(()=>{try{B(JSON.parse(localStorage.getItem('ev-bag')||'{}'));W(JSON.parse(localStorage.getItem('ev-likes')||'[]'))}catch{}Q(new URLSearchParams(location.search).get('q')||'');L(true);refresh();const back=e=>{if(e.persisted)location.reload()};window.addEventListener('pageshow',back);return()=>window.removeEventListener('pageshow',back)},[])
useEffect(()=>{if(loaded){try{localStorage.setItem('ev-bag',JSON.stringify(bag));localStorage.setItem('ev-likes',JSON.stringify(likes))}catch{}}},[bag,likes,loaded])
const stock=v=>account.stock[v.id]??v.stock
const lines=products.flatMap(p=>p.variants.filter(v=>bag[v.id]>0).map(v=>({p,v,q:bag[v.id]})))
const qty=lines.reduce((n,l)=>n+l.q,0),total=lines.reduce((n,l)=>n+l.v.price*l.q,0)
function set(id,q){B(prev=>({...prev,[id]:q}))}
function add(id,buy=false){const v=products.flatMap(p=>p.variants).find(v=>v.id===id);if(!v||!stock(v))return
const next={...bag,[id]:Math.min(stock(v),(bag[id]||0)+1)};B(next)
if(buy){localStorage.setItem('ev-bag',JSON.stringify(next));location.assign('/checkout')}else open('bag')}
function addPair(vs){
 if(vs.some(v=>(bag[v.id]||0)>=stock(v)))return
 B(prev=>Object.assign({},prev,Object.fromEntries(vs.map(v=>[v.id,Math.min(stock(v),(prev[v.id]||0)+1)]))))
 open('bag')
}
function finish(id){localStorage.removeItem('ev-bag');location.replace('/account#'+id)}
return <C.Provider value={{panel,open,qty,lines,set,stock,add,addPair,total,likes,like:n=>W(likes.includes(n)?likes.filter(i=>i!==n):[...likes,n]),account,ready,finish,refresh}}><OrbitHead/><Page path={initial} query={query}/><OrbitFoot/>{panel&&<Overlay kind={panel} close={()=>open()}>{panel==='menu'?<MenuPanel/>:panel==='bag'?<Bag/>:panel==='search'?<SearchPanel/>:<Product quick p={focus}/>}</Overlay>}{error&&<div role="alert" className="notice">{error} <button onClick={refresh}>Retry</button></div>}</C.Provider>}
