import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import SiteBottomNav from "@/components/SiteBottomNav";
import { FESTIVAL_SLUGS, FESTIVAL_TITLES, FESTIVAL_NOTE, FESTIVAL_FAQ_HEADING, festivalRows, festivalFaqs } from "@/lib/festivals-2027";
const LANGS=["en","hi","hinglish","te","ta","kn","bn","mr","gu","ml"] as const;
const SITE="https://www.gitatalk.in";
export const dynamicParams=false;
export function generateStaticParams(){return LANGS.flatMap(lang=>FESTIVAL_SLUGS.map(slug=>({lang,slug})));}
export async function generateMetadata({params}:{params:Promise<{lang:string;slug:string}>}):Promise<Metadata>{
 const {lang,slug}=await params; const title=(FESTIVAL_TITLES[lang]||FESTIVAL_TITLES.en)[slug]; if(!title)return{};
 const url=`${SITE}/${lang}/festivals-2027/${slug}`;
 return {title:`${title} | GitaTalk`,description:`${title} — ${FESTIVAL_NOTE[lang]||FESTIVAL_NOTE.en}`,alternates:{canonical:url,languages:Object.fromEntries([...LANGS.map(l=>[l==="hinglish"?"hi-Latn":l,`${SITE}/${l}/festivals-2027/${slug}`]),["x-default",`${SITE}/en/festivals-2027/${slug}`]])},openGraph:{title,url,siteName:"GitaTalk",type:"website"}};
}
export default async function Page({params}:{params:Promise<{lang:string;slug:string}>}){
 const {lang,slug}=await params;
 if(!LANGS.includes(lang as typeof LANGS[number])||!FESTIVAL_SLUGS.includes(slug as typeof FESTIVAL_SLUGS[number]))notFound();
 const title=(FESTIVAL_TITLES[lang]||FESTIVAL_TITLES.en)[slug];
 const rows=festivalRows(slug);
 const fmt=(d:string)=>new Date(d+"T12:00:00+05:30").toLocaleDateString(lang==="hi"||lang==="mr"?"hi-IN":"en-IN",{weekday:"long",day:"numeric",month:"long",year:"numeric",timeZone:"Asia/Kolkata"});
 const faqs=festivalFaqs(lang,slug,rows.map(([d,n])=>`${n}: ${fmt(d)}`).join("; "));
 const faqSchema={"@context":"https://schema.org","@type":"FAQPage",mainEntity:faqs.map(f=>({"@type":"Question",name:f.q,acceptedAnswer:{"@type":"Answer",text:f.a}}))};
 return (<div className="min-h-screen w-full bg-[#FFFBF5] pb-36 font-sans text-[#1F2937]"><SiteHeader/>
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(faqSchema).replace(/</g,"\\u003c")}} />
 <main className="mx-auto w-full max-w-3xl px-4 pt-6">
 <h1 className="mt-3 text-[28px] font-extrabold leading-tight text-[#9A3412]">{title}</h1>
 <p className="mt-3 text-[16px] leading-relaxed">{FESTIVAL_NOTE[lang]||FESTIVAL_NOTE.en}</p>
 {slug==="holi-2027"&&<p className="mt-3 rounded-xl border border-[#FED7AA] bg-white px-4 py-3 text-[15px]">Holika Dahan 21 March 2027, Rangwali Holi 22 March 2027 (Drik panchang). Sarkari chhutti list me Holi 23 March hai — apne ilaake ki parampara dekhein.</p>}
 <section className="mt-6 overflow-hidden rounded-2xl border border-[#FED7AA] bg-white">
 {rows.map(([d,n],i)=>(<div key={d+n} className={`flex items-center justify-between gap-3 px-4 py-3 ${i%2?"bg-[#FFFBF5]":"bg-white"}`}><span className="font-bold capitalize">{n}</span><span>{fmt(d)}</span></div>))}
 </section>
 <section className="mt-6 rounded-2xl border border-[#FED7AA] bg-white px-4 py-4">
 <h2 className="text-[20px] font-extrabold text-[#9A3412]">{FESTIVAL_FAQ_HEADING[lang]||FESTIVAL_FAQ_HEADING.en}</h2>
 {faqs.map(f=>(<div key={f.q} className="mt-4"><h3 className="font-bold">{f.q}</h3><p className="mt-1 text-[15px] leading-relaxed">{f.a}</p></div>))}
 </section>
 <div className="mt-6 flex flex-wrap gap-2">{FESTIVAL_SLUGS.filter(s=>s!==slug).map(s=>(<Link key={s} href={`/${lang}/festivals-2027/${s}`} className="rounded-full border border-[#FED7AA] bg-white px-4 py-2 text-[14px] font-bold text-[#9A3412]">{(FESTIVAL_TITLES[lang]||FESTIVAL_TITLES.en)[s]}</Link>))}</div>
 <Link href={`/${lang}/chat`} className="mt-8 block rounded-2xl bg-[#EA580C] p-5 text-center font-extrabold text-white">First Chat FREE</Link>
 </main><SiteBottomNav/></div>);
}
