'use client';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

export default function Contact(){
  const ref = useRef();
  useEffect(()=>{
    const ctx = gsap.context(()=>{
      gsap.from('.contact-card', {
        y: 40, opacity: 0, duration: 1, scrollTrigger: { trigger: ref.current, start: 'top 85%' }
      });
    }, ref);
    return ()=> ctx.revert();
  },[]);
  return (
    <section id="contact" className="section" ref={ref}>
      <div className="container contact-card">
        <h2 className="text-3xl font-semibold mb-4">Let’s Connect</h2>
        <p className="text-neutral-400 mb-4">Reach out about internships, freelance work, or collaborations.</p>
        <a href="mailto:vaishnavi@example.com" className="underline">vaishnavi@example.com</a>
      </div>
    </section>
  );
}
