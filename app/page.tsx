"use client";
import React, { useRef, useState, useEffect } from "react";

const PROJECTS = [
  {
    id: "01",
    tag: "Fintech",
    icon: "account_balance_wallet",
    title: "LedgerCore Ecosystem",
    description: "A high-performance trading dashboard built with React, WebSockets, and a Rust backend. Designed to process real-time market data for over 10k concurrent sessions with sub-50ms latency.",
    tech: ["React", "Rust", "WebSockets"]
  },
  {
    id: "02",
    tag: "SaaS",
    icon: "monitoring",
    title: "Nexus Analytics",
    description: "Enterprise data visualization platform for global logistics. Featuring custom D3.js charting engines and a serverless pipeline processing millions of data points daily.",
    tech: ["Next.js", "D3.js", "AWS Lambda"]
  },
  {
    id: "03",
    tag: "Open Source",
    icon: "lock_open",
    title: "OmniAuth Toolkit",
    description: "A zero-dependency authentication middleware for Node.js. Adopted by thousands of developers, focusing on secure defaults and minimal performance overhead.",
    tech: ["TypeScript", "Security", "Node.js"]
  },
  {
    id: "04",
    tag: "Mobile",
    icon: "smartphone",
    title: "Nova Pay App",
    description: "A seamless mobile payment experience built with React Native and Stripe. Features biometric authentication and offline transaction queuing.",
    tech: ["React Native", "Stripe", "Zustand"]
  },
  {
    id: "05",
    tag: "AI / ML",
    icon: "psychology",
    title: "Cerebro Insights",
    description: "An AI-powered document analysis tool using LLMs to extract key insights from legal contracts. Reduces review time by 80%.",
    tech: ["Python", "OpenAI", "FastAPI"]
  },
  {
    id: "06",
    tag: "E-commerce",
    icon: "shopping_cart",
    title: "Lumina Storefront",
    description: "A custom headless e-commerce storefront for a premium fashion brand. Achieved 99/100 Lighthouse score with Edge caching.",
    tech: ["Next.js", "Shopify", "Tailwind"]
  }
];

const SET_SIZE = PROJECTS.length;
const DISPLAY_PROJECTS = [...PROJECTS, ...PROJECTS, ...PROJECTS];

export default function Page() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [activeIndex, setActiveIndex] = useState(SET_SIZE);
  const isSmoothScrollingRef = useRef(false);
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Hero Section Dynamic Text
  const heroWords = ["Precisão", "Performance", "Elegância", "Escalabilidade"];
  const [wordIndex, setWordIndex] = useState(0);
  const [particleStyles, setParticleStyles] = useState<any[]>([]);

  useEffect(() => {
    setParticleStyles(
      Array.from({ length: 25 }).map(() => ({
        left: `${Math.random() * 100}vw`,
        width: `${Math.random() * 3 + 1}px`,
        height: `${Math.random() * 3 + 1}px`,
        animationDelay: `${Math.random() * 15}s`,
        animationDuration: `${Math.random() * 10 + 15}s`
      }))
    );
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % heroWords.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dividerLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const FRAME_COUNT = 240;
    const images: HTMLImageElement[] = [];
    let currentFrameIndex = 0;

    const preloadImages = () => {
      for (let i = 1; i <= FRAME_COUNT; i++) {
        const img = new Image();
        const frameString = i.toString().padStart(5, '0');
        img.src = `/videoFrames/${frameString}.png`;
        images.push(img);
      }
    };

    preloadImages();

    const drawImage = (img: HTMLImageElement) => {
      if (canvas.width !== img.width) canvas.width = img.width;
      if (canvas.height !== img.height) canvas.height = img.height;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
    };

    const updateFrame = (index: number) => {
      if (index === currentFrameIndex) return;
      currentFrameIndex = index;

      const img = images[index - 1];
      if (img) {
        if (img.complete && img.naturalWidth > 0) {
          drawImage(img);
        } else {
          img.onload = () => {
            if (currentFrameIndex === index) {
              drawImage(img);
            }
          };
        }
      }
    };

    let animationFrameId: number;
    let isScrubbing = false;

    const processScroll = () => {
      if (!wrapperRef.current) {
        isScrubbing = false;
        return;
      }

      const rect = wrapperRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const scrolled = -rect.top;
      const maxScroll = rect.height - viewportHeight;

      let progress = 0;
      if (maxScroll > 0) {
        progress = Math.max(0, Math.min(1, scrolled / maxScroll));
      }

      const frameIndex = Math.floor(progress * (FRAME_COUNT - 1)) + 1;
      updateFrame(frameIndex);

      if (dividerLineRef.current) {
        dividerLineRef.current.style.width = `${progress * 100}%`;
        if (dividerLineRef.current.parentElement) {
          dividerLineRef.current.parentElement.style.setProperty('--progress', `${progress * 100}%`);
        }
      }

      isScrubbing = false;
    };

    const handleWindowScroll = () => {
      if (!isScrubbing) {
        isScrubbing = true;
        animationFrameId = requestAnimationFrame(processScroll);
      }
    };

    window.addEventListener('scroll', handleWindowScroll, { passive: true });

    // Draw initial frame
    updateFrame(1);

    return () => {
      window.removeEventListener('scroll', handleWindowScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  useEffect(() => {
    if (carouselRef.current) {
      const target = carouselRef.current.children[SET_SIZE] as HTMLElement;
      if (target) {
        const containerCenter = carouselRef.current.clientWidth / 2;
        const childCenter = target.offsetLeft + target.clientWidth / 2;
        carouselRef.current.scrollLeft = childCenter - containerCenter;
      }
    }
  }, []);

  const handleScroll = () => {
    if (!carouselRef.current) return;
    const containerCenter = carouselRef.current.scrollLeft + carouselRef.current.clientWidth / 2;
    const children = Array.from(carouselRef.current.children);
    let minDistance = Infinity;
    let newActiveIndex = 0;

    children.forEach((child, index) => {
      const childElement = child as HTMLElement;
      const childCenter = childElement.offsetLeft + childElement.clientWidth / 2;
      const distance = Math.abs(childCenter - containerCenter);
      if (distance < minDistance) {
        minDistance = distance;
        newActiveIndex = index;
      }
    });

    setActiveIndex((prev) => (prev !== newActiveIndex ? newActiveIndex : prev));

    if (!isDragging && !isSmoothScrollingRef.current && carouselRef.current) {
      if (newActiveIndex < SET_SIZE) {
        const currentTarget = carouselRef.current.children[newActiveIndex] as HTMLElement;
        const targetIndex = newActiveIndex + SET_SIZE;
        const targetElement = carouselRef.current.children[targetIndex] as HTMLElement;
        const offset = targetElement.offsetLeft - currentTarget.offsetLeft;
        const hasSmooth = carouselRef.current.classList.contains('scroll-smooth');
        if (hasSmooth) carouselRef.current.classList.remove('scroll-smooth');
        carouselRef.current.scrollLeft += offset;
        if (hasSmooth) { void carouselRef.current.offsetWidth; carouselRef.current.classList.add('scroll-smooth'); }
      } else if (newActiveIndex >= SET_SIZE * 2) {
        const currentTarget = carouselRef.current.children[newActiveIndex] as HTMLElement;
        const targetIndex = newActiveIndex - SET_SIZE;
        const targetElement = carouselRef.current.children[targetIndex] as HTMLElement;
        const offset = targetElement.offsetLeft - currentTarget.offsetLeft;
        const hasSmooth = carouselRef.current.classList.contains('scroll-smooth');
        if (hasSmooth) carouselRef.current.classList.remove('scroll-smooth');
        carouselRef.current.scrollLeft += offset;
        if (hasSmooth) { void carouselRef.current.offsetWidth; carouselRef.current.classList.add('scroll-smooth'); }
      }
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!carouselRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - carouselRef.current.offsetLeft);
    setScrollLeft(carouselRef.current.scrollLeft);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !carouselRef.current) return;
    e.preventDefault();
    const x = e.pageX - carouselRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    carouselRef.current.scrollLeft = scrollLeft - walk;
  };

  const scrollPrev = () => {
    if (carouselRef.current && carouselRef.current.children.length > 0) {
      let currentIndex = activeIndex;

      if (currentIndex <= SET_SIZE) {
        const currentTarget = carouselRef.current.children[currentIndex] as HTMLElement;
        const jumpTarget = carouselRef.current.children[currentIndex + SET_SIZE] as HTMLElement;
        const offset = jumpTarget.offsetLeft - currentTarget.offsetLeft;
        const hasSmooth = carouselRef.current.classList.contains('scroll-smooth');
        if (hasSmooth) carouselRef.current.classList.remove('scroll-smooth');
        carouselRef.current.scrollLeft += offset;
        if (hasSmooth) { void carouselRef.current.offsetWidth; carouselRef.current.classList.add('scroll-smooth'); }
        currentIndex += SET_SIZE;
      }

      const targetIndex = currentIndex - 1;
      const target = carouselRef.current.children[targetIndex] as HTMLElement;
      if (target) {
        isSmoothScrollingRef.current = true;
        if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
        scrollTimeoutRef.current = setTimeout(() => { isSmoothScrollingRef.current = false; }, 600);

        const containerCenter = carouselRef.current.clientWidth / 2;
        const childCenter = target.offsetLeft + target.clientWidth / 2;
        carouselRef.current.scrollTo({ left: childCenter - containerCenter, behavior: "smooth" });
      }
    }
  };

  const scrollNext = () => {
    if (carouselRef.current && carouselRef.current.children.length > 0) {
      let currentIndex = activeIndex;

      if (currentIndex >= SET_SIZE * 2 - 1) {
        const currentTarget = carouselRef.current.children[currentIndex] as HTMLElement;
        const jumpTarget = carouselRef.current.children[currentIndex - SET_SIZE] as HTMLElement;
        const offset = jumpTarget.offsetLeft - currentTarget.offsetLeft;
        const hasSmooth = carouselRef.current.classList.contains('scroll-smooth');
        if (hasSmooth) carouselRef.current.classList.remove('scroll-smooth');
        carouselRef.current.scrollLeft += offset;
        if (hasSmooth) { void carouselRef.current.offsetWidth; carouselRef.current.classList.add('scroll-smooth'); }
        currentIndex -= SET_SIZE;
      }

      const targetIndex = currentIndex + 1;
      const target = carouselRef.current.children[targetIndex] as HTMLElement;
      if (target) {
        isSmoothScrollingRef.current = true;
        if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
        scrollTimeoutRef.current = setTimeout(() => { isSmoothScrollingRef.current = false; }, 600);

        const containerCenter = carouselRef.current.clientWidth / 2;
        const childCenter = target.offsetLeft + target.clientWidth / 2;
        carouselRef.current.scrollTo({ left: childCenter - containerCenter, behavior: "smooth" });
      }
    }
  };

  return (
    <>
      {/* Top Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-outline/5">
        <div className="flex justify-between items-center h-20 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
          <a
            className="flex items-center h-10"
            href="#"
          >
            <img src="/logo.png" alt="LIBÓRIO.DEV Logo" className="h-8 w-auto object-contain mr-3" />
            <span className="font-headline-md text-headline-md font-bold text-on-surface tracking-tighter">
              LIBÓRIO.DEV
            </span>
          </a>
          <div className="hidden md:flex gap-10">
            <a
              className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors architectural-line pb-1"
              href="#stacks"
            >
              Stacks
            </a>
            <a
              className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors architectural-line pb-1"
              href="#projetos"
            >
              Projetos
            </a>
            <a
              className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors architectural-line pb-1"
              href="#contacto"
            >
              Contacto
            </a>
          </div>
          <button className="md:hidden text-on-surface-variant p-2">
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </nav>
      <main>
        <div ref={wrapperRef} className="relative">
          {/* Animated Scroll Horizontal Divider Line (Between Hero and Stacks) */}
          <div className="absolute top-[100vh] left-0 w-full md:w-[60%] h-[1px] bg-outline/5 z-20 hidden md:block">
            <div
              ref={dividerLineRef}
              className="h-full bg-gradient-to-r from-primary/50 via-primary to-primary"
              style={{ width: '0%' }}
            />
            {/* Glow effect at the tip of the line */}
            <div
              className="h-[3px] w-8 bg-primary absolute -translate-y-[1px] rounded-full blur-[2px] transition-all duration-75"
              style={{ left: 'calc(var(--progress, 0%) - 2rem)', top: 0 }}
            />
          </div>

          <div className="absolute inset-y-0 right-0 w-2/5 pointer-events-none hidden md:block z-0">
            <div className="sticky top-0 h-screen w-full flex items-center justify-center">
              <canvas
                ref={canvasRef}
                className="w-full h-full object-cover object-[75%_center] opacity-90 mix-blend-screen"
              />
              <div className="absolute inset-y-0 left-0 w-48 bg-gradient-to-r from-background to-transparent"></div>
              <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-background to-transparent"></div>
              <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-background to-transparent"></div>
            </div>
          </div>
          {/* Hero Section */}
          <section className="h-screen flex items-center relative px-margin-mobile md:px-margin-desktop overflow-hidden">
            <div className="max-w-container-max mx-auto w-full grid grid-cols-1 md:grid-cols-5 items-center gap-gutter">
              <div className="flex flex-col gap-stack-lg z-10 md:col-span-3 max-w-2xl">
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="relative flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
                    </span>
                    <span className="font-label-md text-label-md text-primary tracking-[0.3em] uppercase opacity-70">
                      Engenheiro de Software Full Stack
                    </span>
                  </div>
                  <h1 className="font-headline-xl text-headline-lg-mobile md:text-headline-xl text-on-surface leading-[1.05] tracking-tight">
                    Construindo Experiências <br />{" "}
                    <span className="inline-flex relative">
                      <span className="mr-3 text-primary-container italic font-light">com</span>
                      <span className="relative inline-grid overflow-hidden">
                        <span className="invisible italic font-light">Escalabilidade</span>
                        {heroWords.map((word, index) => (
                          <span
                            key={word}
                            className={`absolute left-0 top-0 w-full text-primary-container italic font-light transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${index === wordIndex
                              ? "opacity-100 translate-y-0 blur-0"
                              : index < wordIndex
                                ? "opacity-0 -translate-y-8 blur-sm"
                                : "opacity-0 translate-y-8 blur-sm"
                              }`}
                          >
                            {word}
                          </span>
                        ))}
                      </span>
                    </span>{" "}
                    <br /> e Café.
                  </h1>
                </div>
                <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed opacity-80 border-l-2 border-primary-container/30 pl-6">
                  Transformando problemas complexos em interfaces elegantes e arquiteturas resilientes.
                </p>
                <div className="flex items-center gap-8 mt-4">
                  <a
                    className="font-label-md text-label-md text-on-surface tracking-widest uppercase pb-2 border-b-2 border-primary-container hover:border-primary transition-all duration-300"
                    href="#projetos"
                  >
                    Ver Projetos
                  </a>
                  <a
                    className="font-label-md text-label-md text-on-surface-variant tracking-widest uppercase hover:text-primary transition-colors"
                    href="#contacto"
                  >
                    Entre em Contato
                  </a>
                </div>
              </div>
              {/* Empty space for 3D model (40% width on desktop) */}
              <div className="hidden md:flex h-full items-center justify-center relative pointer-events-none md:col-span-2">
              </div>
            </div>

            {/* Animated Scroll Indicator */}
            <div className="absolute bottom-12 left-margin-mobile md:left-margin-desktop flex flex-col items-center gap-3 opacity-60">
              <span className="font-label-md text-[10px] uppercase tracking-[0.3em] [writing-mode:vertical-rl] rotate-180 text-on-surface-variant">
                Scroll
              </span>
              <div className="w-[1px] h-12 bg-outline/20 relative overflow-hidden flex flex-col justify-start">
                <div className="w-full h-1/3 bg-primary animate-[translate-y-full_2s_ease-in-out_infinite] rounded-full" style={{ animation: "scrollLine 2s infinite" }}></div>
                <style>{`
                  @keyframes scrollLine {
                    0% { transform: translateY(-100%); }
                    50% { transform: translateY(200%); }
                    100% { transform: translateY(300%); }
                  }
                `}</style>
              </div>
            </div>
          </section>
          {/* Tech Stack Integrated Layout */}
          <section
            className="relative min-h-screen flex flex-col justify-center py-section-gap px-margin-mobile md:px-margin-desktop overflow-hidden"
            id="stacks"
          >
            {/* Background 60% esquerdo, deixando 40% livre para o Parallax */}
            <div className="absolute inset-y-0 left-0 w-full md:w-[60%] bg-surface-container-lowest/30 -z-10 overflow-hidden">
              <div className="animated-grid w-full h-full" />
              {/* Smooth fade line on the 60% border */}
              <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent" />
            </div>

            <div className="max-w-container-max mx-auto w-full grid grid-cols-1 md:grid-cols-5 gap-gutter z-10">
              <div className="flex flex-col md:col-span-3">
                <div className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6">
                  <div className="max-w-2xl">
                    <h2 className="font-headline-lg text-4xl md:text-6xl text-on-surface mb-4 leading-tight tracking-tight">
                      Stacks & Tecnologias
                    </h2>
                  </div>
                  <div className="h-[1px] flex-grow bg-outline/10 mx-8 mb-4 hidden md:block"></div>
                  <span className="font-label-md text-outline/40 tracking-[0.2em] uppercase">
                    Expertise // 01
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-8 w-full">
                  {/* Badge 1 */}
                  <div className="flex items-center gap-4 px-6 py-4 rounded-xl glass-panel border border-outline/10 hover:border-primary-container/50 hover:-translate-y-1 transition-all cursor-default group">
                    <div className="w-12 h-12 rounded-full bg-primary-container/10 flex items-center justify-center text-primary-container group-hover:bg-primary-container group-hover:text-on-primary-container transition-colors">
                      <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>coffee</span>
                    </div>
                    <span className="font-headline-sm text-base text-on-surface group-hover:text-primary-container transition-colors font-medium tracking-wide">Java</span>
                  </div>

                  {/* Badge 2 */}
                  <div className="flex items-center gap-4 px-6 py-4 rounded-xl glass-panel border border-outline/10 hover:border-primary-container/50 hover:-translate-y-1 transition-all cursor-default group">
                    <div className="w-12 h-12 rounded-full bg-primary-container/10 flex items-center justify-center text-primary-container group-hover:bg-primary-container group-hover:text-on-primary-container transition-colors">
                      <svg viewBox="0 0 110 110" className="w-6 h-6 text-current" fill="currentColor">
                        <path d="M53.8,11.3C26.1,11.3,22.8,23.1,22.8,23.1L23,35.4H54v3.4H19.9c0,0-15.5-1.8-15.5,23.7C4.4,87,17.2,87,17.2,87h7.2v-11c0-12.8,10.6-13,10.6-13h22.4c12.2,0,12.5-11.8,12.5-11.8V26.3C69.9,13.2,53.8,11.3,53.8,11.3z M38.7,21.6c2.4,0,4.3,1.9,4.3,4.3c0,2.4-1.9-4.3-4.3-4.3c-2.4,0-4.3-1.9-4.3-4.3C34.4,23.6,36.3,21.6,38.7,21.6z M70.1,46.5H47.8c-12.2,0-12.5,11.8-12.5,11.8v24.9c0,13.2,16.1,15,16.1,15c27.7,0,31-11.8,31-11.8l-0.2-12.3H51.1v-3.4h34.1c0,0,15.5,1.8,15.5-23.7C100.7,21.8,88,21.8,88,21.8h-7.2v11C80.8,45.6,70.1,46.5,70.1,46.5z M66.4,78c-2.4,0-4.3-1.9-4.3-4.3c0-2.4,1.9-4.3,4.3-4.3c2.4,0,4.3,1.9,4.3,4.3C70.7,76.1,68.8,78,66.4,78z"/>
                      </svg>
                    </div>
                    <span className="font-headline-sm text-base text-on-surface group-hover:text-primary-container transition-colors font-medium tracking-wide">Python</span>
                  </div>

                  {/* Badge 3 */}
                  <div className="flex items-center gap-4 px-6 py-4 rounded-xl glass-panel border border-outline/10 hover:border-primary-container/50 hover:-translate-y-1 transition-all cursor-default group">
                    <div className="w-12 h-12 rounded-full bg-primary-container/10 flex items-center justify-center text-primary-container group-hover:bg-primary-container group-hover:text-on-primary-container transition-colors">
                      <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>database</span>
                    </div>
                    <span className="font-headline-sm text-base text-on-surface group-hover:text-primary-container transition-colors font-medium tracking-wide">PostgreSQL</span>
                  </div>

                  {/* Badge 4 */}
                  <div className="flex items-center gap-4 px-6 py-4 rounded-xl glass-panel border border-outline/10 hover:border-primary-container/50 hover:-translate-y-1 transition-all cursor-default group">
                    <div className="w-12 h-12 rounded-full bg-primary-container/10 flex items-center justify-center text-primary-container group-hover:bg-primary-container group-hover:text-on-primary-container transition-colors">
                      <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>cloud</span>
                    </div>
                    <span className="font-headline-sm text-base text-on-surface group-hover:text-primary-container transition-colors font-medium tracking-wide">AWS Cloud</span>
                  </div>

                  {/* Badge 5 */}
                  <div className="flex items-center gap-4 px-6 py-4 rounded-xl glass-panel border border-outline/10 hover:border-primary-container/50 hover:-translate-y-1 transition-all cursor-default group">
                    <div className="w-12 h-12 rounded-full bg-primary-container/10 flex items-center justify-center text-primary-container group-hover:bg-primary-container group-hover:text-on-primary-container transition-colors">
                      <svg viewBox="-11.5 -10.23174 23 20.46348" className="w-6 h-6 text-current">
                        <circle cx="0" cy="0" r="2.05" fill="currentColor"/>
                        <g stroke="currentColor" strokeWidth="1" fill="none">
                          <ellipse rx="11" ry="4.2"/>
                          <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
                          <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
                        </g>
                      </svg>
                    </div>
                    <span className="font-headline-sm text-base text-on-surface group-hover:text-primary-container transition-colors font-medium tracking-wide">ReactJS</span>
                  </div>

                  {/* Badge 6 */}
                  <div className="flex items-center gap-4 px-6 py-4 rounded-xl glass-panel border border-outline/10 hover:border-primary-container/50 hover:-translate-y-1 transition-all cursor-default group">
                    <div className="w-12 h-12 rounded-full bg-primary-container/10 flex items-center justify-center text-primary-container group-hover:bg-primary-container group-hover:text-on-primary-container transition-colors">
                      <svg viewBox="0 0 128 128" className="w-6 h-6 text-current" fill="currentColor">
                        <path d="M64 128C99.3462 128 128 99.3462 128 64C128 28.6538 99.3462 0 64 0C28.6538 0 0 28.6538 0 64C0 99.3462 28.6538 128 64 128ZM42.6667 36H55.45L95.7483 91.5672C92.2031 94.6197 87.7562 96.6666 82.8719 97.4338L42.6667 43.1555V92H32V36H42.6667ZM96 36H106.667V92H96V36Z" fillRule="evenodd" clipRule="evenodd"/>
                      </svg>
                    </div>
                    <span className="font-headline-sm text-base text-on-surface group-hover:text-primary-container transition-colors font-medium tracking-wide">NextJS</span>
                  </div>
                </div>
              </div>
              {/* Empty right side to maintain 40% division */}
              <div className="hidden md:block pointer-events-none md:col-span-2"></div>
            </div>
          </section>
        </div>
        {/* Projects Editorial Layout */}
        <section
          className="relative h-screen flex flex-col justify-center py-10 md:py-16 px-margin-mobile md:px-margin-desktop overflow-hidden"
          id="projetos"
        >
          {/* Dynamic 3D Architectural Grid Background */}
          <div className="projects-3d-grid-container">
            <div className="projects-3d-grid"></div>
            <div className="projects-3d-glow"></div>
            {/* Floating Particles */}
            {particleStyles.map((style, i) => (
              <div
                key={i}
                className="particle"
                style={style}
              ></div>
            ))}
          </div>

          <div className="relative z-10 max-w-container-max mx-auto w-full flex flex-col items-center">
            <div className="flex flex-col items-center text-center mb-6 md:mb-8 w-full max-w-3xl">
              <span className="font-label-md text-outline/40 tracking-[0.2em] uppercase mb-2">
                Portfolio // 02
              </span>
              <h2 className="font-headline-lg text-3xl md:text-5xl text-on-surface mb-2 leading-tight tracking-tight">
                Projetos
              </h2>
              <p className="font-body-lg text-on-surface-variant text-sm md:text-base">
                A portfolio of technical challenges and architectural triumphs.
              </p>
            </div>

            {/* Horizontal Carousel */}
            <div className="relative w-full group/carousel flex flex-col items-center">
              <div
                ref={carouselRef}
                onScroll={handleScroll}
                onMouseDown={handleMouseDown}
                onMouseLeave={handleMouseLeave}
                onMouseUp={handleMouseUp}
                onMouseMove={handleMouseMove}
                className={`flex overflow-x-auto gap-4 md:gap-8 py-6 w-full cursor-grab active:cursor-grabbing select-none px-[15vw] md:px-[35vw] lg:px-[37.5vw] 2xl:px-[calc(50vw-225px)] [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] ${isDragging ? '' : 'snap-x snap-mandatory scroll-smooth'}`}
              >
                {DISPLAY_PROJECTS.map((project, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <article
                      key={`${project.id}-${index}`}
                      className={`flex flex-col w-[70vw] md:w-[35vw] lg:w-[25vw] max-w-[400px] shrink-0 snap-center group glass-panel bg-surface-container-lowest/40 border-[6px] border-outline/10 rounded-[2rem] p-4 md:p-6 hover:border-primary hover:ring-4 hover:ring-primary/30 transition-all duration-700 ${isActive ? 'opacity-100 scale-100 shadow-2xl shadow-primary/20 -translate-y-2' : 'opacity-40 scale-[0.9] grayscale-[50%]'}`}
                    >
                      <div className="relative overflow-hidden aspect-video rounded-2xl bg-surface-container-high shrink-0">
                        <div className="absolute inset-0 bg-primary-container/5 opacity-40"></div>
                        <div className="absolute inset-0 flex items-center justify-center opacity-20 grayscale transition-all duration-700 scale-110">
                          <span className="material-symbols-outlined text-[80px] font-thin text-primary-container">
                            {project.icon}
                          </span>
                        </div>
                        <div className="absolute bottom-6 left-6 z-10">
                          <span className="px-3 py-1 bg-background/80 backdrop-blur-md text-xs md:text-sm uppercase tracking-widest font-bold text-primary-container border border-primary-container/20 rounded-full">
                            {project.tag}
                          </span>
                        </div>
                      </div>
                      <div className="flex flex-col flex-grow gap-3 pt-4 px-2 md:px-3 pb-2">
                        <span className="font-label-md text-primary/40 text-[10px] md:text-xs font-semibold tracking-[0.3em]">
                          PROJECT {project.id}
                        </span>
                        <h3 className="font-headline-md text-xl md:text-2xl font-bold text-on-surface transition-colors mb-0.5">
                          {project.title}
                        </h3>
                        <p className="font-body-md text-sm md:text-base text-on-surface-variant leading-snug line-clamp-2 md:line-clamp-3">
                          {project.description}
                        </p>
                        <div className="flex flex-wrap gap-2 pt-2 mt-auto">
                          {project.tech.map((tech) => (
                            <span key={tech} className="px-4 py-1.5 bg-surface-container-high/50 text-on-surface-variant hover:text-primary-container hover:bg-primary-container/10 transition-colors rounded-lg text-xs font-semibold uppercase tracking-wider">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Carousel Controls */}
              <div className="flex justify-center items-center gap-4 mt-2 mb-4">
                <button
                  onClick={scrollPrev}
                  className="w-12 h-12 rounded-full bg-surface-container-lowest text-on-surface flex items-center justify-center transition-all duration-300 border-2 border-outline/10 shadow-sm hover:bg-primary-container hover:text-on-primary-container hover:scale-110 hover:border-primary-container"
                >
                  <span className="material-symbols-outlined">chevron_left</span>
                </button>
                <button
                  onClick={scrollNext}
                  className="w-12 h-12 rounded-full bg-surface-container-lowest text-on-surface flex items-center justify-center transition-all duration-300 border-2 border-outline/10 shadow-sm hover:bg-primary-container hover:text-on-primary-container hover:scale-110 hover:border-primary-container"
                >
                  <span className="material-symbols-outlined">chevron_right</span>
                </button>
              </div>
            </div>
          </div>
        </section>
        {/* Contact Section Bold Finale */}
        <section
          className="h-screen flex flex-col bg-[#F5F0E6] relative overflow-hidden"
          id="contacto"
        >
          <div className="flex-grow flex flex-col items-center justify-center px-margin-mobile md:px-margin-desktop text-center">
            <div className="max-w-4xl w-full">
              <span className="font-label-md text-black/60 tracking-[0.5em] uppercase mb-8 block font-bold">
                Ready for the next build?
              </span>
              <h2 className="font-headline-xl text-headline-lg-mobile md:text-[96px] text-black leading-[1] mb-8">
                Vamos construir <br /> algo{" "}
                <span className="italic font-light text-black/70">
                  excepcional
                </span>
                ?
              </h2>

              <div className="flex flex-col items-center gap-2 mb-12">
                <a href="mailto:edupedro.eng@gmail.com" className="font-body-lg text-xl md:text-2xl text-black hover:opacity-70 transition-opacity">
                  edupedro.eng@gmail.com
                </a>
                <a href="tel:+5586995430841" className="font-body-lg text-xl md:text-2xl text-black hover:opacity-70 transition-opacity">
                  +55 (86) 99543-0841
                </a>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6 mb-16 w-full max-w-3xl mx-auto">                <a
                className="flex flex-1 md:flex-none items-center justify-center min-w-[160px] gap-3 px-8 py-5 bg-black border-2 border-black hover:bg-transparent transition-all duration-300 rounded-2xl hover:-translate-y-1 shadow-xl hover:shadow-2xl group"
                href="https://www.linkedin.com/in/eduardo-lib%C3%B3rio-670929306/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" height="24" width="24" className="text-white group-hover:text-black transition-colors"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
                <span className="font-label-md text-sm tracking-widest uppercase font-bold text-white group-hover:text-black transition-colors">LinkedIn</span>
              </a>

                <a
                  className="flex flex-1 md:flex-none items-center justify-center min-w-[160px] gap-3 px-8 py-5 bg-black border-2 border-black hover:bg-transparent transition-all duration-300 rounded-2xl hover:-translate-y-1 shadow-xl hover:shadow-2xl group"
                  href="https://github.com/LiborioEdu"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" height="24" width="24" className="text-white group-hover:text-black transition-colors"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
                  <span className="font-label-md text-sm tracking-widest uppercase font-bold text-white group-hover:text-black transition-colors">GitHub</span>
                </a>

                <a
                  className="flex flex-1 md:flex-none items-center justify-center min-w-[160px] gap-3 px-8 py-5 bg-black border-2 border-black hover:bg-transparent transition-all duration-300 rounded-2xl hover:-translate-y-1 shadow-xl hover:shadow-2xl group"
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="material-symbols-outlined text-white group-hover:text-black transition-colors">download</span>
                  <span className="font-label-md text-sm tracking-widest uppercase font-bold text-white group-hover:text-black transition-colors">Currículo</span>
                </a>
              </div>
            </div>
          </div>

          {/* Decorative background elements for beige theme */}
          <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-black/5 to-transparent pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-full h-1/4 bg-gradient-to-t from-black/10 to-transparent pointer-events-none"></div>
        </section>
      </main>
    </>
  );
}
