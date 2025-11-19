'use client';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

const projects = [
  { id:1, title: 'Oral Care Concept', subtitle: 'Rotational brush + flossing', img: '/images/p1.jpg' },
  { id:2, title: 'Interlocking Pendant', subtitle: 'Minimal mechanical jewelry', img: '/images/p2.jpg' },
  { id:3, title: 'Wavy Lamp', subtitle: 'Breathable lamp study', img: '/images/p3.jpg' },
  { id:4, title: 'Mumma’s Cooler', subtitle: 'Café drink branding & glass', img: '/images/p4.jpg' },
  { id:5, title: 'Digital Waiting Room', subtitle: 'UX for patient flow', img: '/images/p5.jpg' },
];

export default function WorkSection(){
  const ref = useRef();
  useEffect(()=>{
    const ctx = gsap.context(()=>{
      gsap.from('.project', {
        y: 60, opacity: 0, duration: 0.95, stagger: 0.12,
        scrollTrigger: { trigger: ref.current, start: 'top 80%' }
      });
    }, ref);
    return ()=> ctx.revert();
  }, []);
  return (
    <section id="work" className="section" ref={ref}>
      <div className="container">
        <h2 className="text-3xl font-semibold mb-8">Selected Work</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map(p => (
            <article key={p.id} className="project magnet bg-card rounded-xl overflow-hidden">
              <div className="h-48 bg-neutral-800 flex items-center justify-center">
                <img src={p.img} alt={p.title} className="object-cover w-full h-full"/>
              </div>
              <div className="p-4">
                <h3 className="font-semibold">{p.title}</h3>
                <p className="text-sm text-neutral-400 mt-1">{p.subtitle}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
