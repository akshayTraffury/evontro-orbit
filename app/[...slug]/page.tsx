import Store from '../store'
import products from '../../catalog.json'
type Props={params: Promise<{slug:string[]}>}
export async function generateMetadata({params}:Props){const {slug}=await params;const p=products.find(p=>p.slug===slug[1]);return {title:(p?.title||slug.at(-1)?.replaceAll('-',' '))+' | Evontro',description:p?.description.slice(0,155)}}
export default async function Page({params}:Props){return <Store initial={'/'+(await params).slug.join('/')} />}
