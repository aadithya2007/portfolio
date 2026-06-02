import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
export function useGsapReveal(selector = '.reveal') { const scope = useRef(null); useEffect(() => { const ctx = gsap.context(() => { gsap.utils.toArray(selector).forEach((el) => gsap.fromTo(el, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%' } })); }, scope); return () => ctx.revert(); }, [selector]); return scope; }
