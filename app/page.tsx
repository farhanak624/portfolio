'use client'
import {useEffect,useRef,useState} from 'react'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

const projects=[
['Enterprise Management Platform','Next.js · NestJS · Prisma · PostgreSQL','I built a platform that brings project delivery, CRM, finance and HR together. Managers can review submitted hours, send entries back and trace each decision. Only approved hours count toward project costs.','I enforced permissions for ten roles at the API level and built an eight-bucket receivables dashboard for tracking overdue invoices.'],
['Learning Platform','Course viewer · CRM · Payments','I built a course viewer and blog alongside a CRM for the admissions team. The platform connects the first enquiry to fee collection.','The team can capture leads, manage follow-ups and track payments in one place.']]
const jobs=[
['Mar 2026 — Present','Capitaire','Full Stack Developer','I build internal tools for project delivery, finance and HR, as well as a platform for online learning.'],
['Jul 2024 — Mar 2026','Future Cyber Tech','Software Engineer','I built React interfaces and NestJS services for a US child support management system, including access controls and payment processing.'],
['Sep 2023 — Jun 2024','Bestway Info Tech','Web Developer','I led development of Sophwe, a doctor consultation app with booking, pharmacy ordering and a React administration panel.'],
['Apr 2022 — Mar 2023','UST','Semiconductor Validation','I tested BIOS security on Intel platforms and automated validation procedures with Python and C++.']]
const intro='I build tools that help teams track projects, approve hours and manage payments.'
function playSticker(e:React.MouseEvent<HTMLButtonElement>){
 const el=e.currentTarget
 const face=el.classList.contains('smile')
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches
 const path=el.querySelector('path')!
 path.setAttribute('fill',path.getAttribute('fill')==='#caff74'?(face?'#ff55b5':'#7acfff'):'#caff74')
 if(reduced)return
 el.getAnimations().forEach(a=>a.cancel())
 el.animate(face?[
 {transform:'scale(1)'},{transform:'scale(.82) rotate(-18deg)',offset:.16},
 {transform:'scale(1.16) rotate(374deg)',offset:.78},{transform:'scale(1) rotate(360deg)'}
 ]:[{transform:'translate(0,0)'},{transform:'translate(28%,-28%) scale(.8)'},{transform:'translate(-12%,12%) scale(1.1)'},{transform:'translate(0,0)'}],
 {duration:face?720:460,easing:'ease-in-out'})
}
export default function Home(){
const [active,setActive]=useState(0)
const modal=useRef<HTMLDialogElement>(null)
useEffect(()=>{
gsap.registerPlugin(ScrollTrigger)
const mm=gsap.matchMedia()
mm.add('(prefers-reduced-motion: no-preference)',()=>{
const lenis=new Lenis({autoRaf:true,anchors:true,duration:1})
lenis.on('scroll',ScrollTrigger.update)
gsap.from('h1 .line',{y:38,opacity:0,stagger:.09,duration:.68,ease:'power3.out'})
gsap.from('.art',{scale:0,rotate:-35,delay:.38,duration:.7,ease:'back.out(2)'})
gsap.fromTo('#about span',{color:'#999388'},{color:'#080808',stagger:1,scrollTrigger:{trigger:'#about',start:'top 90%',end:'bottom 50%',scrub:.3}})
gsap.utils.toArray<HTMLElement>('details').forEach(el=>gsap.from(el,{y:40,opacity:0,duration:.65,scrollTrigger:{trigger:el,start:'top 98%'}}))

const cards=gsap.utils.toArray<HTMLElement>('.project')
gsap.from('#work h2',{yPercent:50,opacity:.2,scrollTrigger:{trigger:'#work',start:'top 98%',end:'top 64%',scrub:.45}})
gsap.to('#work b',{rotation:210,ease:'none',scrollTrigger:{trigger:'#work',start:'top bottom',end:'top top',scrub:.55}})
cards.forEach((card,index)=>{
  const side=index?1:-1
  const frame=card.querySelector('.frame')!
  const zoom=card.querySelector('.zoom')!
  const caption=card.querySelectorAll('h3,p')
  const tl=gsap.timeline({scrollTrigger:{trigger:card,start:'top 99%',end:index?'top 32%':'top 42%',scrub:.5}})
  tl.from(frame,{scale:.78,rotation:side*5,yPercent:12,transformOrigin:'50% 55%',duration:1,ease:'power2.out'},0)
    .from(zoom,{scale:1.32,duration:1,ease:'power1.out'},0)
    .from(caption,{y:22,opacity:.25,duration:.45,stagger:.09},.36)
  gsap.fromTo(zoom,{yPercent:0,scale:1},{yPercent:-2,scale:1.07,ease:'none',immediateRender:false,scrollTrigger:{trigger:card,start:'top 30%',end:'bottom top',scrub:.45}})
})
const eyes=gsap.utils.toArray<SVGElement>('.smile ellipse')
const eyeX=gsap.quickTo(eyes,'x',{duration:.22})
const eyeY=gsap.quickTo(eyes,'y',{duration:.22})
const smile=document.querySelector('.smile')!
const point=gsap.quickTo('.arrow svg','rotation',{duration:.45,ease:'power2.out'})
gsap.set('.arrow svg',{transformOrigin:'50% 50%'})
const move=(e:PointerEvent)=>{
 if(e.pointerType!=='mouse')return
 const rect=smile.getBoundingClientRect()
 if(rect.bottom<0)return
 const x=e.clientX-rect.left-rect.width/2,y=e.clientY-rect.top-rect.height/2
 const d=Math.max(60,Math.hypot(x,y))
 eyeX(6*x/d);eyeY(5*y/d)
 point(25*(e.clientX/innerWidth-.5)+20*(e.clientY/innerHeight-.5))
}
window.addEventListener('pointermove',move)
const refresh=()=>ScrollTrigger.refresh()
document.addEventListener('toggle',refresh,true)
return ()=>{lenis.destroy();window.removeEventListener('pointermove',move);document.removeEventListener('toggle',refresh,true)}
})
return ()=>mm.revert()
},[])
return <>
<header id="top" className="flex items-center"><a className="logo" href="#top" aria-label="Farhan home">fa</a><nav className="flex"><a href="#work">Work</a><a href="#about">About</a><a href="#experience">Experience</a></nav><a className="ml-auto" href="/Farhan-CV.pdf" target="_blank">Résumé ↗</a><a className="pill dark" href="#contact">Get in touch</a></header>
<main>
<section className="hero text-center">
<div className="badge">Full Stack Developer • Kerala, India</div>
<h1><span className="line">HEY, I’M<button type="button" className="art smile" aria-label="Spin the smiley" onClick={playSticker}><svg viewBox="0 0 100 100"><path fill="#ff55b5" d="M50 6 Q65 -6 71 12 Q92 9 89 29 Q109 39 94 53 Q104 71 83 76 Q80 96 62 90 Q49 107 38 91 Q17 100 16 79 Q-4 76 6 56 Q-7 42 10 31 Q6 10 27 13 Q35 -4 50 6"/><ellipse cx="38" cy="39" rx="4" ry="9"/><ellipse cx="62" cy="39" rx="4" ry="9"/><path d="M26 55 Q50 85 74 55" stroke="black" strokeWidth="5" strokeLinecap="round" fill="none"/></svg></button></span>
<span className="line">FARHAN<i/> <button type="button" className="art arrow" aria-label="Bounce the cursor" onClick={playSticker}><svg viewBox="0 0 100 100"><path d="M6 71L42 35 25 18 95 5 81 76 64 58 28 95Z" fill="#7acfff" stroke="black" strokeWidth="6" strokeLinejoin="round"/></svg></button></span></h1>
<p>I’m Muhammed Farhan A K. I build web apps<br className="hidden sm:block"/> from the interface to the database.</p>
<a className="pill" href="#work">View my work ↓</a>
</section>
<p id="about">{intro.split(' ').map(w=><span key={w}>{w} </span>)}</p>
<section id="work"><h2>Selected work <b>✦</b></h2>
<div className="grid md:grid-cols-2 gap-8">{projects.map(([name,stack],i)=><button key={name} className="project text-left" onClick={()=>{setActive(i);modal.current?.showModal()}}><div className="frame"><div className="zoom"><div className={'shot pic'+i}/></div></div><h3>{name} ↗</h3><p>{stack}</p></button>)}</div>
<small>Project visuals are illustrative.</small></section>
<dialog ref={modal} data-lenis-prevent="" aria-label={projects[active][0]}><form method="dialog"><button className="float-right" aria-label="Close">✕</button></form><h3>{projects[active][0]}</h3>{projects[active].slice(1).map(s=><p key={s}>{s}</p>)}</dialog>
<section id="experience"><h2>Experience</h2>{jobs.map(([date,org,role,desc])=><details key={org}><summary><span>{date}</span><strong>{org}</strong><span>{role}</span></summary><p>{desc}</p></details>)}</section>
<section id="skills"><h2>My toolkit</h2><div className="flex flex-wrap gap-3">{'TypeScript,React,Next.js,Node.js,NestJS,PostgreSQL,MongoDB,Prisma,AWS,Git'.split(',').map(s=><span key={s}>{s}</span>)}</div></section>
</main>
<footer id="contact" className="text-center"><h2>Let’s build<br/>something.</h2><a className="pill dark" href="mailto:farhanak624@gmail.com">farhanak624@gmail.com ↗</a><div className="flex justify-center gap-6"><a href="https://github.com/farhanak624">GitHub ↗</a><a href="https://linkedin.com/in/muhammed-farhan-a-k-6645271b6">LinkedIn ↗</a><a href="#top">Back to top ↑</a></div></footer></>
}
