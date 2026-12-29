import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import SiteBottomNav from "@/components/SiteBottomNav";
import { CHALISA_SLUGS, CHALISA_TITLES, CHALISA_TEXT, CHALISA_DAY, CHALISA_UI, chalisaIntro } from "@/lib/chalisa-aarti";
const LANGS=["en","hi","hinglish","te","ta","kn","bn","mr","gu","ml"] as const;
const SITE="https://www.gitatalk.in";
export const dynamicParams=false;
export function generateStaticParams(){return LANGS.flatMap(lang=>CHALISA_SLUGS.map(slug=>({lang,slug})));}
export async function generateMetadata({params}:{params:Promise<{lang:string;slug:string}>}):Promise<Metadata>{
 const {lang,slug}=await params; const title=(CHALISA_TITLES[lang]||CHALISA_TITLES.en)[slug]; if(!title)return{};
 const url=`${SITE}/${lang}/chalisa-aarti/${slug}`;
 return {title:`${title} — ${ (CHALISA_UI[lang]||CHALISA_UI.en).path } FREE | GitaTalk`,description:chalisaIntro(lang,slug),alternates:{canonical:url,languages:Object.fromEntries([...LANGS.map(l=>[l==="hinglish"?"hi-Latn":l,`${SITE}/${l}/chalisa-aarti/${slug}`]),["x-default",`${SITE}/en/chalisa-aarti/${slug}`]])},openGraph:{title,url,siteName:"GitaTalk",type:"website"}};
}
export default async function Page({params}:{params:Promise<{lang:string;slug:string}>}){
 const {lang,slug}=await params;
 if(!LANGS.includes(lang as typeof LANGS[number])||!CHALISA_SLUGS.includes(slug as typeof CHALISA_SLUGS[number]))notFound();
 const ui=CHALISA_UI[lang]||CHALISA_UI.en;
 const title=(CHALISA_TITLES[lang]||CHALISA_TITLES.en)[slug];
 const stanzas=CHALISA_TEXT[slug].split(/\n\s*\n/);
 return (<div className="min-h-screen w-full bg-[#FFFBF5] pb-36 font-sans text-[#1F2937]"><SiteHeader/>
 <main className="mx-auto w-full max-w-3xl px-4 pt-6">
 <h1 className="mt-3 text-[28px] font-extrabold leading-tight text-[#9A3412]">{title}</h1>
 <p className="mt-3 text-[16px] leading-relaxed">{chalisaIntro(lang,slug)}</p>
 <section className="mt-6 rounded-2xl border border-[#FED7AA] bg-white px-4 py-4">
 <h2 className="text-[20px] font-extrabold text-[#9A3412]">{ui.mah}</h2>
 <p className="mt-2 text-[15px] leading-relaxed">{ui.note}</p>
 <p className="mt-3 text-[15px]"><span className="font-bold text-[#9A3412]">{ui.day}: </span>{(CHALISA_DAY[lang]||CHALISA_DAY.en)[slug]}</p>
 </section>
 <section className="mt-6 rounded-2xl border border-[#FED7AA] bg-white px-4 py-5">
 <h2 className="text-center text-[22px] font-extrabold text-[#9A3412]">{ui.path}</h2>
 {stanzas.map((s,i)=>(<p key={i} className="mt-4 whitespace-pre-line text-center text-[18px] leading-[1.9]">{s}</p>))}
 </section>
 <h2 className="mt-8 text-[20px] font-extrabold text-[#9A3412]">{ui.more}</h2>
 <div className="mt-3 flex flex-wrap gap-2">{CHALISA_SLUGS.filter(s=>s!==slug).map(s=>(<Link key={s} href={`/${lang}/chalisa-aarti/${s}`} className="rounded-full border border-[#FED7AA] bg-white px-4 py-2 text-[14px] font-bold text-[#9A3412]">{(CHALISA_TITLES[lang]||CHALISA_TITLES.en)[s]}</Link>))}</div>
 <Link href={`/${lang}/chat`} className="mt-8 block rounded-2xl bg-[#EA580C] p-5 text-center font-extrabold text-white">{ui.cta}</Link>
 </main><SiteBottomNav/></div>);
}
