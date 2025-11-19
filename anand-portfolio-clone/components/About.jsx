'use client';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

export default function About(){
  const ref = useRef();
  useEffect(()=>{
    const ctx = gsap.context(()=>{
      gsap.from('.about-card', {
        y: 40, opacity: 0, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 80%' }
      });
    }, ref);
    return ()=> ctx.revert();
  },[]);
  return (
    <section id="about" className="section" ref={ref}>
      <div className="container max-w-2xl about-card">
        <h2 className="text-3xl font-semibold mb-4">About</h2>
        <p className="text-neutral-300 leading-relaxed">
          I’m Vaishnavi Anand Patel — a product designer focused on crafting meaningful interactions, clear visual hierarchy, and delightful motion systems. I build prototypes, interaction specs, and design systems for physical & digital products.
        </p>
      </div>
    </section>
  );
}
