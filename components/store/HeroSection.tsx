/* eslint-disable @next/next/no-img-element */
'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { Button } from '@/components/ui/button';
import { ArrowRightIcon } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const heroContent = [
  {
    title: "صوت فائق، أداء لا مثيل له",
    description: "اكتشف سماعات الرأس Adidas-style التي تجمع بين الأناقة الألمانية وجودة الصوت الاحترافية.",
    image: "/images/hero-headphone-1.png", // Replace with actual image paths
    alt: "سماعات رأس أنيقة Adidas-style باللون الأسود",
    gradient: "linear-gradient(to right, hsl(var(--background)), hsl(var(--muted)))",
  },
  {
    title: "راحة تدوم، تصميم يواكبك",
    description: "مصممة لنمط حياتك النشط. خفيفة الوزن، متينة، ومريحة لساعات طويلة من الاستماع.",
    image: "/images/hero-headphone-2.png",
    alt: "سماعات رأس Adidas-style رياضية باللون الأبيض",
    gradient: "linear-gradient(to right, hsl(var(--muted)), hsl(var(--background)))",
  },
  {
    title: "تجربة صوتية غامرة، بكل تفاصيلها",
    description: "استمتع بكل نغمة وإيقاع بوضوح استثنائي. تكنولوجيا متطورة للصوت الأكثر نقاءً.",
    image: "/images/hero-headphone-3.png",
    alt: "سماعات رأس Adidas-style عصرية باللون الرمادي",
    gradient: "linear-gradient(to right, hsl(var(--background)), hsl(var(--muted)))",
  },
];

export default function HeroSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const heroRef = useRef(null);
  const q = gsap.utils.selector(heroRef);

  useEffect(() => {
    // Initial animation for the first slide
    gsap.fromTo(q('.hero-content > *'),
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 1, stagger: 0.2, ease: 'power3.out' }
    );
    gsap.fromTo(q('.hero-image'),
      { opacity: 0, scale: 0.9 },
      { opacity: 1, scale: 1, duration: 1.2, ease: 'power3.out' }
    );

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % heroContent.length);
    }, 7000); // Change slide every 7 seconds

    return () => clearInterval(interval);
  }, [q]);

  useEffect(() => {
    // GSAP animation for slide transitions
    gsap.timeline()
      .to(q('.hero-content > *'), { opacity: 0, y: -20, duration: 0.5, stagger: 0.1, ease: 'power2.in' })
      .to(q('.hero-image'), { opacity: 0, scale: 0.9, duration: 0.5, ease: 'power2.in' }, '<')
      .set(q('.hero-section-container'), { background: heroContent[currentIndex].gradient })
      .fromTo(q('.hero-content > *'),
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1, stagger: 0.2, ease: 'power3.out' }
      )
      .fromTo(q('.hero-image'),
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, duration: 1.2, ease: 'power3.out' }, '<' // Stagger with the content animation
      );

  }, [currentIndex, q]);

  const currentItem = heroContent[currentIndex];

  return (
    <section ref={heroRef} className="relative h-[calc(100vh-4rem)] flex items-center justify-center overflow-hidden bg-background text-foreground">
      <div
        className="hero-section-container absolute inset-0 transition-all duration-1000 ease-in-out"
        style={{ background: currentItem.gradient }}
      ></div>
      <div className="relative z-10 container mx-auto px-4 py-16 grid md:grid-cols-2 gap-8 items-center">
        <div className="hero-content flex flex-col justify-center text-center md:text-left">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4 leading-tight">
            {currentItem.title}
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8">
            {currentItem.description}
          </p>
          <Button size="lg" className="w-fit mx-auto md:mx-0">
            تسوق الآن <ArrowRightIcon className="ml-2 h-5 w-5" />
          </Button>
        </div>
        <div className="hero-image flex justify-center items-center relative">
          <img
            src={currentItem.image}
            alt={currentItem.alt}
            className="w-3/4 md:w-full max-w-lg object-contain drop-shadow-2xl"
            priority
          />
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-2 z-20">
        {heroContent.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`block h-2 w-2 rounded-full transition-all duration-300 transform ${
              currentIndex === idx ? 'bg-primary scale-150' : 'bg-muted-foreground hover:bg-foreground'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
