'use client';
import {useState} from 'react';
import {stats,benefits,tracks,curriculum,faqs,timeline} from '../data/content';

const S=({id,eyebrow,title,children,alt})=>(
 <section id={id} className={`px-5 py-16 md:py-24 ${alt?'bg-white/[.03]':''}`}>
  <div className="mx-auto max-w-6xl">
   {eyebrow&&<p className="mb-3 text-xs font-bold uppercase tracking-[.25em] text-cyan-300">{eyebrow}</p>}
   {title&&<h2 className="mb-8 max-w-3xl text-3xl font-extrabold leading-tight md:text-5xl">{title}</h2>}
   {children}
  </div>
 </section>);
const Card=({children})=><div className="rounded-2xl border border-white/10 bg-white/[.05] p-6">{children}</div>;
const CTA=({children='Talk to an advisor'})=><a href="#faq" className="inline-block rounded-full bg-cyan-400 px-6 py-3 font-bold text-slate-950 hover:bg-cyan-300">{children}</a>;

export default function Sections(){
 const [menu,setMenu]=useState(false),[track,setTrack]=useState('Product'),[open,setOpen]=useState(0),[faq,setFaq]=useState(0);
 return <>
 <header className="sticky top-0 z-50 border-b border-white/10 bg-[#070b1a]/90 backdrop-blur">
  <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
   <a href="#" className="text-lg font-extrabold">Business <span className="text-cyan-300">+ AI</span> PGP</a>
   <nav className="hidden gap-6 text-sm md:flex">{['Tracks','Curriculum','Capstone','FAQ'].map(x=><a key={x} href={'#'+x.toLowerCase()} className="hover:text-cyan-300">{x}</a>)}</nav>
   <div className="flex items-center gap-3"><span className="hidden md:block"><CTA>Apply now</CTA></span>
   <button aria-label="Toggle menu" aria-expanded={menu} onClick={()=>setMenu(!menu)} className="rounded-lg border border-white/20 px-3 py-2 md:hidden">☰</button></div>
  </div>
  {menu&&<nav className="flex flex-col gap-3 px-5 pb-5 md:hidden">{['Tracks','Curriculum','Capstone','FAQ'].map(x=><a key={x} onClick={()=>setMenu(false)} href={'#'+x.toLowerCase()}>{x}</a>)}</nav>}
 </header>

 <section className="relative overflow-hidden px-5 py-20 md:py-32">
  <div aria-hidden className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl"/>
  <div className="relative mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
   <div><p className="mb-4 text-xs font-bold uppercase tracking-[.25em] text-cyan-300">12-month online programme</p>
   <h1 className="text-4xl font-extrabold leading-[1.05] md:text-6xl">Move into leadership with <span className="text-cyan-300">Business + AI</span> skills.</h1>
   <p className="mt-6 text-lg text-slate-300">An original-content structural clone study: learn how AI reshapes product, marketing, operations and strategy — then prove it with a capstone.</p>
   <div className="mt-8 flex flex-wrap gap-3"><CTA>Get programme details</CTA><a href="#curriculum" className="rounded-full border border-white/25 px-6 py-3 font-bold">View curriculum</a></div>
   <ul className="mt-8 flex flex-wrap gap-2 text-sm">{['Online','Tech & non-tech','Role-specific paths'].map(x=><li key={x} className="rounded-full bg-white/10 px-3 py-1">{x}</li>)}</ul></div>
   <div aria-hidden className="rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-500/30 via-indigo-500/20 to-fuchsia-500/20 p-8">
    <svg viewBox="0 0 400 260" className="w-full"><circle cx="200" cy="120" r="70" fill="none" stroke="#67e8f9" strokeWidth="3"/><circle cx="90" cy="60" r="28" fill="#164e63"/><circle cx="320" cy="70" r="22" fill="#312e81"/><circle cx="300" cy="200" r="34" fill="#701a75"/><path d="M90 60 200 120 320 70M200 120 300 200" stroke="#a5f3fc" strokeWidth="2"/><text x="200" y="128" textAnchor="middle" fill="#fff" fontSize="26" fontWeight="700">AI</text></svg>
    <p className="text-center text-sm text-slate-300">Designed with practitioner input (placeholder)</p></div>
  </div>
 </section>

 <S eyebrow="Outcomes" title="A snapshot of learner outcomes (illustrative)">
  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{stats.map(([a,b])=><Card key={b}><p className="text-3xl font-extrabold text-cyan-300">{a}</p><p className="mt-2 text-slate-300">{b}</p></Card>)}</div>
  <p className="mt-4 text-sm text-slate-400">Numbers are placeholders for layout study, not claims.</p></S>

 <S alt eyebrow="Why now" title="Every business role is being reshaped by AI."><p className="max-w-3xl text-lg text-slate-300">Teams that understand both the business problem and the AI tooling will set the pace. This programme builds that dual fluency, role by role.</p><div className="mt-8"><CTA>Get expert consultation</CTA></div></S>

 <S eyebrow="Benefits" title="Six ways this programme helps you become AI-first">
  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{benefits.map((b,i)=><Card key={b}><p className="text-cyan-300 font-bold">0{i+1}</p><h3 className="mt-2 text-xl font-bold">{b}</h3></Card>)}</div></S>

 <S alt id="tracks" eyebrow="Specialisations" title="Choose a track based on your current role">
  <div role="tablist" className="mb-6 flex flex-wrap gap-2">{Object.keys(tracks).map(t=><button key={t} role="tab" aria-selected={track===t} onClick={()=>setTrack(t)} className={`rounded-full px-5 py-2 font-bold ${track===t?'bg-cyan-400 text-slate-950':'border border-white/25'}`}>{t}</button>)}</div>
  <div className="grid gap-4 md:grid-cols-3">{tracks[track].map(x=><Card key={x}><h3 className="text-xl font-bold">{x}</h3><p className="mt-2 text-slate-300">Hands-on projects, live cases and mentor feedback.</p></Card>)}</div></S>

 <S eyebrow="Cohort snapshot" title="Who learns alongside you">
  <div className="grid gap-4 md:grid-cols-3">{[['Experience mix',[35,45,20]],['Backgrounds',[40,30,30]],['Industries',[50,25,25]]].map(([t,vals])=><Card key={t}><h3 className="mb-4 font-bold">{t}</h3>{vals.map((v,i)=><div key={i} className="mb-3"><div className="h-3 rounded bg-white/10"><div className="h-3 rounded bg-cyan-400" style={{width:v+'%'}}/></div><p className="mt-1 text-xs text-slate-400">Segment {i+1} — {v}% (illustrative)</p></div>)}</Card>)}</div></S>

 <S alt eyebrow="Programme snapshot" title="The programme at a glance">
  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{[['Duration','12 months, structured phases'],['Format','100% online, weekends'],['Commitment','~9 hrs/week'],['Eligibility','Working professionals'],['Tracks','Product · Marketing · Supply Chain'],['Certificate','Programme certificate']].map(([a,b])=><Card key={a}><p className="text-xs uppercase tracking-widest text-cyan-300">{a}</p><p className="mt-2 text-lg font-bold">{b}</p></Card>)}</div></S>

 <S eyebrow="Case studies" title="Solve live business problems"><div className="grid gap-4 md:grid-cols-3">{['Retention challenge','Growth funnel redesign','Forecasting at scale'].map(x=><Card key={x}><h3 className="text-xl font-bold">{x}</h3><p className="mt-2 text-slate-300">Pick a real company challenge, ship an outcome, present the evidence.</p></Card>)}</div></S>

 <S alt eyebrow="Mentors" title="Learn from practitioners"><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{['Product leader','Growth operator','Supply-chain head','AI strategist'].map(x=><Card key={x}><div aria-hidden className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-cyan-500/25 text-2xl font-extrabold">{x[0]}</div><h3 className="font-bold">{x}</h3><p className="text-sm text-slate-400">Placeholder mentor profile</p></Card>)}</div></S>

 <S eyebrow="Who it's for" title="Built for working professionals"><div className="grid gap-4 md:grid-cols-3">{[['Early–mid career','Become the go-to AI person on your team.'],['Mid–senior','Lead AI adoption in your function.'],['Founders & CXOs','Set the AI direction for your organisation.']].map(([a,b])=><Card key={a}><h3 className="text-xl font-bold">{a}</h3><p className="mt-2 text-slate-300">{b}</p></Card>)}</div></S>

 <S alt id="curriculum" eyebrow="Curriculum" title="Foundations first, specialisation next">
  <div className="space-y-3">{curriculum.map(([t,d],i)=><div key={t} className="rounded-2xl border border-white/10 bg-white/[.04]">
   <button aria-expanded={open===i} onClick={()=>setOpen(open===i?-1:i)} className="flex w-full items-center justify-between p-5 text-left font-bold">{t}<span>{open===i?'−':'+'}</span></button>
   {open===i&&<p className="px-5 pb-5 text-slate-300">{d}</p>}</div>)}</div></S>

 <S id="capstone" eyebrow="Capstone" title="Exhibit your skill with a final project"><p className="max-w-3xl text-lg text-slate-300">Build a working solution for your track, put it in front of real users, and present measurable results to a panel.</p></S>

 <S alt eyebrow="Comparison" title="Short course vs 12-month depth">
  <div className="grid gap-4 md:grid-cols-2"><Card><h3 className="text-xl font-bold">A short course</h3><ul className="mt-3 list-disc space-y-2 pl-5 text-slate-300"><li>Tool familiarity</li><li>Surface-level use cases</li><li>Certificate of completion</li></ul></Card>
  <Card><h3 className="text-xl font-bold text-cyan-300">A 12-month programme</h3><ul className="mt-3 list-disc space-y-2 pl-5 text-slate-300"><li>Business fundamentals with AI, end to end</li><li>Specialised track + live cases</li><li>Mentorship and a senior peer cohort</li></ul></Card></div></S>

 <S eyebrow="Immersion" title="In-person days where the cohort becomes a community"><div className="grid gap-4 sm:grid-cols-3">{[['2','Days'],['5+','Sessions'],['3+','Projects']].map(([a,b])=><Card key={b}><p className="text-4xl font-extrabold text-cyan-300">{a}</p><p>{b}</p></Card>)}</div></S>

 <S alt eyebrow="Legacy" title="A decade of building (placeholder timeline)"><ol className="space-y-6 border-l border-white/15 pl-6">{timeline.map(([y,d])=><li key={y}><p className="font-extrabold text-cyan-300">{y}</p><p className="text-slate-300">{d}</p></li>)}</ol></S>

 <S eyebrow="Why us" title="Reading the job market, applied to Business + AI"><div className="grid gap-4 md:grid-cols-3">{['Outcome-led legacy','Curriculum that stays current','Frontier AI exposure'].map(x=><Card key={x}><h3 className="text-xl font-bold">{x}</h3><p className="mt-2 text-slate-300">Original placeholder copy for this section type.</p></Card>)}</div></S>

 <S alt eyebrow="Backed by" title="Supported by business and tech leaders"><div className="flex flex-wrap gap-3">{['Partner A','Partner B','Partner C','Partner D','Partner E'].map(x=><span key={x} className="rounded-xl border border-white/15 px-5 py-3 font-bold text-slate-300">{x}</span>)}</div></S>

 <S eyebrow="Masterclass" title="Register for a free masterclass"><p className="mb-6 text-slate-300">See how we teach before you decide.</p><CTA>Save my seat</CTA></S>

 <S alt id="faq" eyebrow="FAQ" title="Got questions? We've got answers">
  <div className="space-y-3">{faqs.map(([q,a],i)=><div key={q} className="rounded-2xl border border-white/10 bg-white/[.04]">
   <button aria-expanded={faq===i} onClick={()=>setFaq(faq===i?-1:i)} className="flex w-full items-center justify-between p-5 text-left font-bold">{q}<span>{faq===i?'−':'+'}</span></button>
   {faq===i&&<p className="px-5 pb-5 text-slate-300">{a}</p>}</div>)}</div></S>

 <footer className="border-t border-white/10 px-5 py-12 pb-28 md:pb-12"><div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-6">
  <p className="font-extrabold">Business <span className="text-cyan-300">+ AI</span> PGP</p>
  <p className="max-w-md text-sm text-slate-400">Original-content structural clone study. Not affiliated with any referenced programme. Placeholder copy and illustrative numbers throughout.</p></div></footer>

 <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-[#070b1a]/95 p-3 md:hidden"><a href="#faq" className="block rounded-full bg-cyan-400 py-3 text-center font-bold text-slate-950">Get programme details</a></div>
 </>;
}
