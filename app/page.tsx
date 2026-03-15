"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, animate, motion, useMotionValue, Variants } from "framer-motion";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

const testimonials = [
  {
    name: "Lucie a Martin K.",
    text: "Od první studie až po předání domu jsme cítili naprostou jistotu. Každý detail byl promyšlený, komunikace klidná a výsledek působí nadčasově i velmi luxusně."
  },
  {
    name: "Ing. Petra Novotná",
    text: "Oceňuji mimořádnou preciznost provedení i schopnost převést naši představu do čistého, elegantního prostoru. Interiér dnes funguje přesně tak, jak jsme si přáli."
  },
  {
    name: "Marek a Tereza V.",
    text: "Spolupráce byla profesionální, transparentní a bez zbytečných kompromisů. Dům má výjimečnou atmosféru a kvalita materiálů je znát na každém kroku."
  },
  {
    name: "Richard Dvořák",
    text: "Velmi si vážím disciplíny v harmonogramu i rozpočtu. Studio dokázalo skloubit technickou přesnost s jemným citem pro architekturu a výsledný celek působí skutečně reprezentativně."
  },
  {
    name: "Jana Bílková",
    text: "Nešlo jen o stavbu, ale o kompletní servis a promyšlené vedení celého procesu. Finální realizace je světlá, klidná a přesně odpovídá tomu, co jsme chtěli pro rodinný život."
  },
  {
    name: "Tomáš a Klára H.",
    text: "Nejvíc nás překvapila úroveň detailu a cit pro proporce. Výsledkem je domov, který působí noblesně, ale zároveň přirozeně a velmi komfortně pro každodenní fungování."
  }
];

const duplicatedTestimonials = [...testimonials, ...testimonials];

const services = [
  {
    title: "Komerční budovy",
    text: "Moderní kanceláře a obchodní centra navržená pro efektivitu a reprezentaci.",
    image: "/SVG/01.svg.svg",
    alt: "Komerční budovy",
  },
  {
    title: "Rodinné domy",
    text: "Nadčasové bydlení s důrazem na detail, udržitelnost a maximální komfort.",
    image: "/SVG/02.svg.svg",
    alt: "Rodinné domy",
  },
  {
    title: "Penthousy",
    text: "Precizně navržené rezidenční prostory s čistou estetikou a vysokým standardem provedení.",
    image: "/SVG/03.svg.svg",
    alt: "Penthousy",
  },
  {
    title: "Státní zakázky",
    text: "Komplexní architektonické studie a projekty od prvního náčrtu po realizaci.",
    image: "/SVG/04.svg.svg",
    alt: "Státní zakázky",
  },
];

const galleryItems = [
  {
    title: "Nemovitost N.1",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    image: "/pictures/gallery_large.png",
    alt: "Nemovitost N.1",
  },
  {
    title: "Penthouse L.3",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    image: "/pictures/gallery_small_top.png",
    alt: "Penthouse L.3",
  },
  {
    title: "Vila B.7",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    image: "/pictures/gallery_small_bottom.png",
    alt: "Vila B.7",
  },
];

const processSteps = [
  { num: "1", title: "Konzultace", desc: "Pochopíme vaše osobní i prostorové potřeby a společně definujeme vizi vašeho budoucího domova nebo projektu. Úvodní schůzka je nezávazná a klíčová pro správný směr." },
  { num: "2", title: "Návrh a studie", desc: "Naši zkušení architekti přetaví vaše představy do vizuálně poutavého konceptu s využitím pokročilých 3D modelů. Ladíme každý detail k dokonalosti." },
  { num: "3", title: "Projekt", desc: "Kompletně připravíme precizní projektovou a realizační dokumentaci. Vyřídíme za vás všechna potřebná stavební povolení a komunikaci s úřady." },
  { num: "4", title: "Realizace", desc: "Stavbu vedeme pod přísným dohledem kvalitního stavebního dozoru. Dodržujeme všechny termíny a předáváme vám hotové dílo bez stresu." },
];

const faqItems = [
  { q: "Jak dlouho trvá průměrný projekt?", a: "Každý projekt je individuální. Návrh trvá několik týdnů, stavba pak od měsíce do roku." },
  { q: "Zajišťujete i stavební povolení?", a: "Ano, nabízíme kompletní inženýring včetně komunikace s úřady." },
  { q: "Kde působíte?", a: "Převážně v ČR a na Slovensku." },
  { q: "Lze domluvit nezávaznou schůzku?", a: "Určitě. Úvodní konzultace je vždy zdarma." },
  { q: "Jaké materiály při stavbě používáte?", a: "Zakládáme si na kvalitních a udržitelných materiálech, které zaručují dlouhou životnost." },
  { q: "Poskytujete záruku na provedené práce?", a: "Na veškeré naše stavební práce i použitý materiál poskytujeme nadstandardní záruky." },
];

const menuSections = [
  { title: "Interiéry", links: ["ukázky.", "proces.", "poptat."] },
  { title: "Exteriéry", links: ["ukázky.", "proces.", "poptat."] },
  { title: "Rekonstrukce", links: ["ukázky.", "proces.", "poptat."] },
];
export default function Page() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [prevSlide, setPrevSlide] = useState(-1);
  const [hoveredMenu, setHoveredMenu] = useState<string | null>(null);
  const [activeProcess, setActiveProcess] = useState<number | null>(0);
  const [parallaxPos, setParallaxPos] = useState({ x: 0, y: 0 });
  const [mobileOpenMenu, setMobileOpenMenu] = useState<string | null>(null);
  const [isMarqueeHovered, setIsMarqueeHovered] = useState(false);
  const [isMarqueeDragging, setIsMarqueeDragging] = useState(false);
  const [marqueeLoopWidth, setMarqueeLoopWidth] = useState(0);
  const processImageRef = useRef<HTMLDivElement>(null);
  const marqueeTrackRef = useRef<HTMLDivElement>(null);
  const marqueeAnimationRef = useRef<ReturnType<typeof animate> | null>(null);
  const marqueeX = useMotionValue(0);

  const slides = [
    {
      image: "/pictures/hero_main.png",
      tag: "Stavební společnost",
      headline: "měníme vize na\nskutečnost.",
      subText: "Stavební společnost specializující se na rekonstrukce",
    },
    {
      image: "/pictures/hero_main2.png",
      tag: "Architektura a design",
      headline: "tvoříme moderní\ndomovy.",
      subText: "Spojujeme precizní řemeslo s moderními technologiemi",
    },
    {
      image: "/pictures/hero_main3.png",
      tag: "Kompletní realizace",
      headline: "design bez\nkompromisů.",
      subText: "Od prvního návrhu až po předání klíčů",
    },
  ];
  // Auto-advance slider
  useEffect(() => {
    const timer = setInterval(() => {
      setPrevSlide(currentSlide);
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [currentSlide, slides.length]);

  useEffect(() => {
    const track = marqueeTrackRef.current;
    if (!track) return;

    const updateWidth = () => {
      setMarqueeLoopWidth(track.scrollWidth / 2);
    };

    updateWidth();

    const observer = new ResizeObserver(updateWidth);
    observer.observe(track);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const wrapOffset = (value: number, width: number) => {
      if (!width) return 0;
      const wrapped = value % width;
      return wrapped > 0 ? wrapped - width : wrapped;
    };

    const startMarquee = () => {
      if (!marqueeLoopWidth || isMarqueeHovered || isMarqueeDragging) return;

      const startX = wrapOffset(marqueeX.get(), marqueeLoopWidth);
      marqueeX.set(startX);
      marqueeAnimationRef.current?.stop();
      marqueeAnimationRef.current = animate(marqueeX, startX - marqueeLoopWidth, {
        duration: marqueeLoopWidth / 40,
        ease: "linear",
        repeat: Infinity,
        repeatType: "loop",
      });
    };

    startMarquee();

    return () => marqueeAnimationRef.current?.stop();
  }, [isMarqueeDragging, isMarqueeHovered, marqueeLoopWidth, marqueeX]);

  return (
    <main className="min-h-screen">
      {/* 1. NAVBAR */}
      <nav className="fixed top-0 w-full bg-[#F5F5F5]/90 backdrop-blur-md z-50 border-b border-[#D9D9D9]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-4 md:py-5 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center">
            <img src="/pictures/logo2.svg" alt="STOLBAU" className="h-[10px] md:h-[12px] w-auto object-contain" />
          </Link>
          <div className="hidden md:flex items-center gap-8 font-medium">
            <Link href="#sluzby" className="hover:opacity-70 transition-opacity">Služby</Link>
            <Link href="#o-nas" className="hover:opacity-70 transition-opacity">O nás</Link>
            <Link href="#postup" className="hover:opacity-70 transition-opacity">Postup</Link>
            <Link href="#faq" className="hover:opacity-70 transition-opacity">FAQ</Link>
          </div>
          <Link href="#kontakt" className="px-4 sm:px-6 py-2.5 bg-[#404040] text-[#F5F5F5] rounded-full font-bold hover:bg-[#404040]/90 transition-all text-sm sm:text-base shrink-0">
            Kontakt
          </Link>
        </div>
      </nav>

      {/* 2. SLIDER HERO SECTION */}
      <motion.section
        className="pt-8 md:pt-28 px-4 sm:px-6"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <motion.div
          layout
          transition={{ layout: { duration: 0.45, type: "spring", bounce: 0.14 } }}
          className="relative w-full max-w-[1400px] mx-auto h-auto min-h-[80svh] md:h-[calc(100vh-6rem)] md:min-h-[600px] max-h-none md:max-h-[900px] rounded-3xl md:rounded-[40px] overflow-hidden mt-16 md:mt-4 bg-[#131313]"
        >

          {/* Background Images Stacked with True Crossfade and Ken Burns Effect */}
          {slides.map((slide, index) => {
            const isActive = currentSlide === index;
            const isPrev = prevSlide === index;
            return (
              <img
                key={index}
                src={slide.image}
                alt={`Slide ${index + 1}`}
                className={`absolute inset-0 w-full h-full object-cover origin-center z-0 transition-opacity duration-[1500ms] ease-in-out
                  ${isActive ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}
                `}
                style={{
                  transform: isActive || isPrev ? "scale(1.1)" : "scale(1)",
                  transition: isActive
                    ? "transform 10000ms linear, opacity 1500ms ease-in-out"
                    : isPrev
                      ? "transform 10000ms linear, opacity 1500ms ease-in-out"
                      : "transform 0ms linear, opacity 1500ms ease-in-out"
                }}
              />
            );
          })}

          {/* Gradient Overlay must be z-10 over the z-0 images */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#131313] to-[#4C4C4C]/40 z-10 pointer-events-none"></div>

          {/* Main Hero Content (z-20) */}
          <div className="relative z-20 flex flex-col justify-start md:justify-center items-start h-full min-h-[80svh] md:min-h-0 p-5 sm:p-7 md:p-16 lg:p-24 pt-6 sm:pt-8 md:pt-16 lg:pt-24 pb-12 sm:pb-16 md:pb-16 lg:pb-24 w-full text-left pointer-events-none">

            <div className="w-full max-w-3xl pl-3 sm:pl-4 md:pl-8 border-l border-[#F5F5F5]/30 flex flex-col">

              {/* Smooth Text Crossfade Container */}
              <div className="relative w-full h-[260px] sm:h-[290px] md:h-[350px]">
                {slides.map((slide, index) => (
                  <div
                    key={`text-${index}`}
                    className={`absolute top-0 left-0 w-full flex flex-col items-start transition-opacity duration-1000 ease-in-out
                      ${currentSlide === index ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}
                    `}
                  >
                    <p className="text-[#F5F5F5]/70 text-[11px] sm:text-sm md:text-base tracking-[0.22em] uppercase mb-3 md:mb-4 font-light">
                      {slide.tag}
                    </p>
                    <h1 className="text-[2.35rem] sm:text-5xl md:text-6xl lg:text-[80px] font-light text-[#F5F5F5] leading-[0.98] tracking-tight mb-5 sm:mb-6 md:mb-8 whitespace-pre-line text-left">
                      {slide.headline}
                    </h1>
                    <p className="text-sm sm:text-base md:text-xl text-[#F5F5F5]/80 max-w-[18rem] sm:max-w-xl mb-7 sm:mb-10 md:mb-12 font-light text-left">
                      {slide.subText}
                    </p>

                    {/* Glassmorphism CTA Button */}
                    <Link href="#o-nas" className="group inline-flex items-center justify-between gap-3 sm:gap-6 px-1 py-1 pl-4 sm:pl-8 bg-white/20 backdrop-blur-sm border border-white/20 rounded-full hover:bg-white/30 transition-all shadow-lg text-[#F5F5F5]">
                      <span className="font-light tracking-wide uppercase text-[11px] sm:text-sm">zjistit více</span>
                      <div className="w-9 h-9 sm:w-12 sm:h-12 bg-[#D9D9D9] rounded-full flex items-center justify-center text-[#404040] group-hover:scale-105 transition-transform">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>

              <div className="md:hidden mt-4 w-full max-w-sm pointer-events-auto">
                <div className="flex flex-col gap-y-3">
                  {menuSections.map((section) => {
                    const isOpen = mobileOpenMenu === section.title;

                    return (
                      <motion.div
                        layout
                        transition={{ layout: { duration: 0.35, type: "spring", bounce: 0.12 } }}
                        key={section.title}
                        className="rounded-2xl border border-white/12 bg-white/6 backdrop-blur-[6px] overflow-hidden"
                      >
                        <button
                          type="button"
                          className="w-full flex items-center justify-between px-3 py-3 text-left text-[#F5F5F5]"
                          onClick={() => setMobileOpenMenu(isOpen ? null : section.title)}
                        >
                          <span className="text-xs uppercase tracking-[0.28em] font-light">{section.title}</span>
                          <span className={`text-xs leading-none transition-transform duration-300 ${isOpen ? "rotate-45" : "rotate-0"}`}>+</span>
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen ? (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3, ease: "easeOut" }}
                              className="overflow-hidden"
                            >
                              <div className="px-3 pb-3 flex flex-col gap-1.5 items-start">
                                {section.links.map((link) => (
                                  <Link
                                    key={link}
                                    href="#"
                                    className="text-[#F5F5F5]/78 text-xs font-light italic tracking-[0.08em] hover:opacity-70 transition-opacity"
                                  >
                                    {link}
                                  </Link>
                                ))}
                              </div>
                            </motion.div>
                          ) : null}
                        </AnimatePresence>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Bottom Left Square Indicators */}
            <div className="hidden md:flex absolute bottom-6 left-5 sm:bottom-8 sm:left-7 md:bottom-12 md:left-16 lg:left-24 items-start justify-start gap-3 sm:gap-4 pointer-events-auto">
              {slides.map((_, index) => (
                <button
                  key={`dot-${index}`}
                  onClick={() => setCurrentSlide(index)}
                  className={`transition-all duration-500 rounded-sm
                    ${currentSlide === index ? "w-5 h-5 sm:w-6 sm:h-6 bg-white border-2 border-white" : "w-3.5 h-3.5 sm:w-4 sm:h-4 border border-white/70 hover:border-white"}
                  `}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            {/* Stable Accordion Hover Menu on Right */}
            <div
              className="hidden md:block absolute right-8 md:right-12 lg:right-16 top-1/2 -translate-y-1/2 pointer-events-auto"
              onMouseLeave={() => setHoveredMenu(null)}
            >
              <div className="flex flex-col gap-10 text-right items-end w-fit ml-auto">
                {menuSections.map((section) => {
                  const isHovered = hoveredMenu === section.title;
                  const isAnyHovered = hoveredMenu !== null;
                  const showCurrent = isHovered || !isAnyHovered;

                  return (
                    <div
                      key={section.title}
                      className={`relative flex flex-col items-end w-fit ml-auto transition-opacity duration-500
                        ${showCurrent ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}
                      `}
                      onMouseEnter={() => setHoveredMenu(section.title)}
                    >
                      <div className="flex items-center gap-4 cursor-pointer w-fit">
                        <span className={`text-sm uppercase tracking-widest font-light py-2 transition-colors duration-300
                            ${isHovered ? "text-gray-300" : "text-[#F5F5F5]"}
                         `}>
                          {section.title}
                        </span>
                        <div className={`h-[1px] transition-all duration-300 bg-white ${isHovered ? "w-16 opacity-50" : "w-8 opacity-100"}`}></div>
                      </div>

                      {/* Accordion Sub-items Menu */}
                      <div
                        className={`absolute top-full right-0 z-20 flex flex-col gap-3 items-end overflow-hidden transition-all duration-500 ease-in-out w-fit
                           ${isHovered ? "max-h-40 opacity-100 mt-2" : "max-h-0 opacity-0 mt-2"}
                         `}
                      >
                        {section.links.map((link) => (
                          <Link key={link} href="#" className="text-[#F5F5F5] text-sm font-light italic hover:opacity-70 transition-opacity w-fit ml-auto pr-12">
                            {link}
                          </Link>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </motion.div>
      </motion.section>

      {/* 3. SERVICES GRID */}
      <motion.section
        id="sluzby" className="px-4 sm:px-6 relative z-10"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <motion.div
          className="hidden md:grid md:grid-cols-4 gap-6 mt-12 max-w-[1400px] mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Service 1 */}
          <motion.div
            variants={itemVariants}
            className="bg-transparent p-6 rounded-3xl transition-all duration-300 ease-in-out border border-transparent hover:bg-white hover:shadow-xl hover:border-[#D9D9D9]/50 hover:-translate-y-1 flex flex-col items-start text-left">
            <img src="/SVG/01.svg.svg" alt="Komerční budovy" className="h-16 w-auto mb-6" />
            <h3 className="text-xl font-bold mb-3">Komerční budovy</h3>
            <p className="opacity-70 leading-relaxed text-sm font-light">Moderní kanceláře a obchodní centra navržená pro efektivitu a reprezentaci.</p>
          </motion.div>
          {/* Service 2 */}
          <motion.div
            variants={itemVariants}
            className="bg-transparent p-6 rounded-3xl transition-all duration-300 ease-in-out border border-transparent hover:bg-white hover:shadow-xl hover:border-[#D9D9D9]/50 hover:-translate-y-1 flex flex-col items-start text-left">
            <img src="/SVG/02.svg.svg" alt="Rodinné domy" className="h-16 w-auto mb-6" />
            <h3 className="text-xl font-bold mb-3">Rodinné domy</h3>
            <p className="opacity-70 leading-relaxed text-sm font-light">Nadčasové bydlení s důrazem na detail, udržitelnost a maximální komfort.</p>
          </motion.div>
          {/* Service 3 */}
          <motion.div
            variants={itemVariants}
            className="bg-transparent p-6 rounded-3xl transition-all duration-300 ease-in-out border border-transparent hover:bg-white hover:shadow-xl hover:border-[#D9D9D9]/50 hover:-translate-y-1 flex flex-col items-start text-left">
            <img src="/SVG/03.svg.svg" alt="Penthous" className="h-16 w-auto mb-6" />
            <h3 className="text-xl font-bold mb-3">Penthous</h3>
            <p className="opacity-70 leading-relaxed text-sm font-light">Ekologické a rychlé stavby s perfektními tepelně izolačními vlastnostmi.</p>
          </motion.div>
          {/* Service 4 */}
          <motion.div
            variants={itemVariants}
            className="bg-transparent p-6 rounded-3xl transition-all duration-300 ease-in-out border border-transparent hover:bg-white hover:shadow-xl hover:border-[#D9D9D9]/50 hover:-translate-y-1 flex flex-col items-start text-left">
            <img src="/SVG/04.svg.svg" alt="Státní zakázky" className="h-16 w-auto mb-6" />
            <h3 className="text-xl font-bold mb-3">Státní zakázky</h3>
            <p className="opacity-70 leading-relaxed text-sm font-light">Komplexní architektonické studie a projekty od prvního náčrtu po realizaci.</p>
          </motion.div>
        </motion.div>
        <motion.div
          className="md:hidden mt-8 -mr-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <div className="flex gap-4 overflow-x-auto pr-4 snap-x snap-mandatory touch-pan-x [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            {services.map((service) => (
              <motion.div
                key={service.title}
                variants={itemVariants}
                className="snap-start shrink-0 w-[80vw] rounded-[28px] border border-[#D9D9D9]/70 bg-white p-5 shadow-sm flex flex-col items-start text-left"
              >
                <img src={service.image} alt={service.alt} className="h-12 w-auto mb-5" />
                <h3 className="text-lg font-bold mb-2">{service.title}</h3>
                <p className="opacity-70 leading-relaxed text-sm font-light">{service.text}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.section>

      {/* 4. ABOUT SECTION */}
      <motion.section
        id="o-nas" className="w-full bg-[#E5E5E5] py-14 md:py-20 mt-10"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center gap-10 md:gap-24">
          <div className="flex-1">
            <h2 className="text-[2rem] sm:text-4xl md:text-5xl lg:text-5xl font-bold leading-tight text-left text-[#404040]">
              Tvoříme domovy,<br /> ve kterých je radost žít.
            </h2>
          </div>
          <div className="flex-1 flex flex-col items-start text-left">
            <p className="text-base md:text-lg opacity-80 leading-relaxed mb-8 md:mb-10 font-light text-[#404040]">
              Spojujeme precizní řemeslo s moderními technologiemi a udržitelným designem. Naším cílem je, aby se váš sen o dokonalém domově stal skutečností. Pomáháme vám na každém kroku, od první skici až po předání klíčů, abychom společně vytvořili prostor, který bude odrážet vaši osobnost, potřeby a hodnoty.
            </p>
            {/* Custom Pill Button with inner circle */}
            <Link href="#kontakt" className="group inline-flex items-center justify-between gap-6 px-1.5 py-1.5 pl-8 bg-[#404040] rounded-full hover:bg-[#404040]/90 transition-all shadow-md text-[#F5F5F5]">
              <span className="font-bold tracking-wide text-sm">zjistit více.</span>
              <div className="w-10 h-10 bg-[#D9D9D9] rounded-full flex items-center justify-center text-[#404040] group-hover:scale-105 transition-transform">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
              </div>
            </Link>
          </div>
        </div>
      </motion.section>

      {/* 5. BENTO GALLERY */}
      <motion.section
        className="px-4 sm:px-6"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="max-w-[1400px] mx-auto mt-10 md:mt-16">
          <div className="md:hidden -mr-4">
            <div className="flex gap-4 overflow-x-auto pr-4 snap-x snap-mandatory touch-pan-x [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
              {galleryItems.map((item) => (
                <div key={item.title} className="snap-start shrink-0 w-[86vw] h-[360px] relative rounded-[28px] overflow-hidden group">
                  <img src={item.image} alt={item.alt} className="absolute inset-0 w-full h-full object-cover z-0 transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-[#767676]/30 z-10 pointer-events-none"></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#131313]/80 via-[#131313]/40 to-transparent z-10 pointer-events-none"></div>
                  <div className="absolute bottom-5 left-5 text-left z-20 pr-14">
                    <div className="text-[#F5F5F5] font-light text-xl tracking-wide drop-shadow-md">{item.title}</div>
                    <p className="text-sm font-light text-[#D9D9D9] mt-2">{item.text}</p>
                  </div>
                  <div className="absolute top-5 right-5 z-20 w-11 h-11 bg-white rounded-full flex items-center justify-center text-[#404040] shadow-lg">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="7" y1="17" x2="17" y2="7" /><polyline points="7 7 17 7 17 17" /></svg>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="hidden md:grid md:grid-cols-2 gap-4 h-[calc(100vh-6rem)] min-h-[600px] max-h-[900px]">

            {/* Left large image - spans 1 columns md, but it's a 2-col grid */}
            <div className="h-full relative rounded-[40px] overflow-hidden group">
              <img src="/pictures/gallery_large.png" alt="Nemovitost N.1" className="absolute inset-0 w-full h-full object-cover z-0 transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-[#767676]/30 z-10 pointer-events-none"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#131313]/80 via-[#131313]/40 to-transparent z-10 pointer-events-none"></div>
              {/* Corner UI */}
              <div className="absolute bottom-8 left-8 text-left z-20">
                <div className="text-[#F5F5F5] font-light text-2xl tracking-wide drop-shadow-md">Nemovitost N.1</div>
                <p className="text-sm font-light text-[#D9D9D9] mt-2">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
              </div>
              <div className="absolute top-8 right-8 z-20 w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#404040] shadow-lg hover:scale-110 transition-transform cursor-pointer">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="7" y1="17" x2="17" y2="7" /><polyline points="7 7 17 7 17 17" /></svg>
              </div>
            </div>

            {/* Right column - stacked images */}
            <div className="h-full flex flex-col gap-4">

              {/* Top Right Image - 65% height */}
              <div className="relative w-full h-[65%] rounded-[40px] overflow-hidden group">
                <img src="/pictures/gallery_small_top.png" alt="Penthous L.3" className="absolute inset-0 w-full h-full object-cover z-0 transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-[#767676]/30 z-10 pointer-events-none"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#131313]/80 via-[#131313]/40 to-transparent z-10 pointer-events-none"></div>
                {/* Corner UI */}
                <div className="absolute bottom-8 left-8 text-left z-20">
                  <div className="text-[#F5F5F5] font-light text-xl tracking-wide drop-shadow-md">Penthous L.3</div>
                  <p className="text-sm font-light text-[#D9D9D9] mt-2">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                </div>
                <div className="absolute top-8 right-8 z-20 w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#404040] shadow-lg hover:scale-110 transition-transform cursor-pointer">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="7" y1="17" x2="17" y2="7" /><polyline points="7 7 17 7 17 17" /></svg>
                </div>
              </div>

              {/* Bottom Right Image - 35% height */}
              <div className="relative w-full h-[35%] rounded-[40px] overflow-hidden group">
                <img src="/pictures/gallery_small_bottom.png" alt="Vila B.7" className="absolute inset-0 w-full h-full object-cover z-0 transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-[#767676]/30 z-10 pointer-events-none"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#131313]/80 via-[#131313]/40 to-transparent z-10 pointer-events-none"></div>
                {/* Corner UI */}
                <div className="absolute bottom-8 left-8 text-left z-20">
                  <div className="text-[#F5F5F5] font-light text-xl tracking-wide drop-shadow-md">Vila B.7</div>
                  <p className="text-sm font-light text-[#D9D9D9] mt-2">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                </div>
                <div className="absolute top-8 right-8 z-20 w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#404040] shadow-lg hover:scale-110 transition-transform cursor-pointer">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="7" y1="17" x2="17" y2="7" /><polyline points="7 7 17 7 17 17" /></svg>
                </div>
              </div>

            </div>
          </div>
        </div>
      </motion.section>

      {/* 6. FAQ SECTION */}
      <motion.section
        id="faq" className="px-4 sm:px-6"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="bg-[#F5F5F5] rounded-[28px] md:rounded-[40px] p-6 sm:p-8 md:p-16 max-w-[1400px] mx-auto mt-12 md:mt-16 grid lg:grid-cols-12 gap-8 md:gap-12 items-start [&>h2]:lg:col-span-5 [&>h2]:lg:sticky [&>h2]:lg:top-32">
          <h2 className="text-3xl md:text-5xl font-light text-left">Nejčastější otázky a odpovědi</h2>
          <motion.div
            className="mt-6 md:mt-12 lg:mt-0 lg:col-span-7 flex flex-col gap-4 md:gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {faqItems.map((faq, i) => (
              <motion.details
                key={i}
                variants={itemVariants}
                className="group border-b border-[#D9D9D9] pb-4 marker:content-[''] bg-transparent"
              >
                <summary className="flex justify-between items-center outline-none cursor-pointer py-2">
                  <h3 className="text-lg font-bold group-hover:opacity-70 transition-opacity">{faq.q}</h3>
                  <span className="text-[#404040] group-open:rotate-180 transition-transform font-bold text-xl ml-4">▼</span>
                </summary>
                <div className="pt-2 pb-2 opacity-70 leading-relaxed font-medium">
                  {faq.a}
                </div>
              </motion.details>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* 7. PROCESS / TIMELINE */}
      <motion.section
        id="postup" className="px-4 sm:px-6"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="bg-[#F5F5F5] rounded-[28px] md:rounded-[40px] p-6 sm:p-8 md:p-16 max-w-[1400px] mx-auto mt-8 flex flex-col md:h-[calc(100vh-6rem)] md:min-h-[650px] md:max-h-[850px]">
          <h2 className="text-4xl md:text-5xl font-light text-left mb-6 md:mb-0">Postup naší spolupráce</h2>
          <div className="md:hidden -mr-6 sm:-mr-8 mt-6">
            <div className="flex gap-4 overflow-x-auto pr-6 sm:pr-8 snap-x snap-mandatory touch-pan-x [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
              {processSteps.map((step) => (
                <div key={step.num} className="snap-start shrink-0 w-[82vw] rounded-[28px] border border-[#D9D9D9] bg-white p-5">
                  <div className="w-10 h-10 rounded-full border-2 border-[#404040] text-[#404040] flex items-center justify-center text-base font-bold mb-5">{step.num}</div>
                  <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                  <p className="leading-relaxed font-medium opacity-70 text-sm">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="hidden md:grid md:grid-cols-2 gap-12 mt-12 flex-1 min-h-0 h-full">
            {/* Left: Interactive Accordion List */}
            <div className="flex flex-col gap-6 justify-center h-full overflow-hidden pr-4">
              {[
                { num: "1", title: "Konzultace", desc: "Pochopíme vaše osobní i prostorové potřeby a společně definujeme vizi vašeho budoucího domova nebo projektu. Úvodní schůzka je nezávazná a klíčová pro správný směr." },
                { num: "2", title: "Návrh a studie", desc: "Naši zkušení architekti přetaví vaše představy do vizuálně poutavého konceptu s využitím pokročilých 3D modelů. Ladíme každý detail k dokonalosti." },
                { num: "3", title: "Projekt", desc: "Kompletně připravíme precizní projektovou a realizační dokumentaci. Vyřídíme za vás všechna potřebná stavební povolení a komunikaci s úřady." },
                { num: "4", title: "Realizace", desc: "Stavbu vedeme pod přísným dohledem kvalitního stavebního dozoru. Dodržujeme všechny termíny a předáváme vám hotové dílo bez stresu." },
              ].map((step, i) => {
                const isActive = activeProcess === i;
                return (
                  <div key={i} className="flex items-start gap-6 cursor-pointer group shrink-0" onClick={() => setActiveProcess(isActive ? null : i)}>
                    <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center shrink-0 text-lg font-bold transition-colors duration-300 ${isActive ? 'border-[#404040] text-[#404040]' : 'border-[#D9D9D9] text-[#D9D9D9] group-hover:border-[#404040]/50 group-hover:text-[#404040]/50'}`}>
                      {step.num}
                    </div>
                    <div className="pt-1 w-full border-b border-[#D9D9D9] pb-6">
                      <h3 className={`text-2xl font-bold transition-colors duration-300 ${isActive ? 'text-[#404040]' : 'text-[#404040]/50 group-hover:text-[#404040]/80'}`}>{step.title}</h3>
                      <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isActive ? 'max-h-40 opacity-70 mt-3' : 'max-h-0 opacity-0 mt-0'}`}>
                        <p className="leading-relaxed font-medium">{step.desc}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right: Portrait Image Box */}
            <div
              ref={processImageRef}
              className="relative w-full h-[400px] md:h-full rounded-[40px] overflow-hidden group"
              onMouseMove={(e) => {
                if (!processImageRef.current) return;
                const rect = processImageRef.current.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width - 0.5;
                const y = (e.clientY - rect.top) / rect.height - 0.5;
                setParallaxPos({ x, y });
              }}
              onMouseLeave={() => setParallaxPos({ x: 0, y: 0 })}
            >
              <img
                src="/pictures/process_main.png"
                alt="Postup spolupráce"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 ease-out"
                style={{ transform: `scale(1.1) translate(${parallaxPos.x * -20}px, ${parallaxPos.y * -20}px)` }}
              />
            </div>
          </div>
        </div>
      </motion.section>

      {/* 8. TESTIMONIALS / CARDS */}
      <motion.section
        className="bg-[#E5E5E5] py-16 md:py-24 w-full mt-12 md:mt-16"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center">

          {/* Left Text */}
          <div className="lg:col-span-4">
            <h2 className="text-[2rem] sm:text-4xl md:text-5xl font-light text-[#404040] leading-tight text-left">
              Stavíme na pevné důvěře a maximální spokojenosti našich klientů.
            </h2>
          </div>

          <div className="lg:col-span-8 flex flex-col gap-8 overflow-hidden rounded-l-[32px] lg:rounded-l-none">
            <div
              className="overflow-x-auto pb-4 pl-4 touch-pan-x [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] -ml-4"
            >
              <motion.div
                ref={marqueeTrackRef}
                className="flex w-max gap-6 cursor-grab active:cursor-grabbing"
                style={{ x: marqueeX }}
                drag="x"
                dragConstraints={{ left: -marqueeLoopWidth, right: 0 }}
                dragElastic={0}
                onHoverStart={() => {
                  setIsMarqueeHovered(true);
                  marqueeAnimationRef.current?.stop();
                }}
                onHoverEnd={() => {
                  setIsMarqueeHovered(false);
                }}
                onDragStart={() => {
                  setIsMarqueeDragging(true);
                  marqueeAnimationRef.current?.stop();
                }}
                onDragEnd={() => {
                  setIsMarqueeDragging(false);
                }}
              >
                {duplicatedTestimonials.map((t, i) => (
                  <div
                    key={i}
                    className="shrink-0 w-[85vw] sm:w-[360px] md:w-[440px] bg-[#333333] rounded-[28px] md:rounded-[32px] p-5 sm:p-8 md:p-9 relative overflow-hidden group border border-white/5"
                    onMouseMove={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
                      e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
                    }}
                  >
                    <div
                      className="pointer-events-none absolute -inset-px rounded-[32px] opacity-0 transition duration-300 group-hover:opacity-100"
                      style={{ background: 'radial-gradient(600px circle at var(--mouse-x, 0) var(--mouse-y, 0), rgba(255,255,255,0.06), transparent 40%)' }}
                    />

                    <div className="relative z-10 text-[#F5F5F5] h-full flex flex-col">
                      <div className="flex items-center gap-1.5 text-[#D9D9D9]">
                        {Array.from({ length: 5 }).map((_, starIndex) => (
                          <svg key={starIndex} width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="opacity-90">
                            <path d="M12 2.75l2.84 5.76 6.36.92-4.6 4.48 1.09 6.33L12 17.25 6.31 20.24l1.09-6.33-4.6-4.48 6.36-.92L12 2.75z" />
                          </svg>
                        ))}
                      </div>
                      <p className="text-sm sm:text-base md:text-lg leading-relaxed opacity-80 font-light flex-1 mt-5 sm:mt-8">
                        {t.text}
                      </p>
                      <div className="w-16 h-px bg-white/20 my-5 sm:my-7"></div>
                      <p className="text-[11px] sm:text-sm uppercase tracking-[0.2em] text-white/70">{t.name}</p>

                      <div className="absolute -top-2 -right-2 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center transition-transform group-hover:bg-white/20 group-hover:scale-110">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="7" y1="17" x2="17" y2="7" /><polyline points="7 7 17 7 17 17" /></svg>
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>

        </div>
      </motion.section>

      {/* 9. FOOTER */}
      <motion.footer
        id="kontakt" className="pt-16 md:pt-24 pb-10 md:pb-12 px-4 sm:px-6 border-t border-[#D9D9D9]"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row justify-between gap-10 md:gap-12">
          <div className="flex flex-col gap-4">
            <div className="text-2xl md:text-3xl font-bold tracking-widest text-[#404040]">STOLBAU</div>
            <p className="opacity-70 max-w-xs font-medium">Spolehlivý partner pro vaše stavební projekty a inovativní architektonické návrhy.</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-10 md:gap-16 lg:gap-32">
            <div className="flex flex-col gap-4 font-medium">
              <span className="font-bold text-xl mb-2 text-[#404040]">Služby</span>
              <Link href="#sluzby" className="opacity-70 hover:opacity-100 transition-opacity">Komerční budovy</Link>
              <Link href="#sluzby" className="opacity-70 hover:opacity-100 transition-opacity">Rodinné domy</Link>
              <Link href="#sluzby" className="opacity-70 hover:opacity-100 transition-opacity">Dřevostavby</Link>
              <Link href="#sluzby" className="opacity-70 hover:opacity-100 transition-opacity">Interiéry</Link>
            </div>
            <div className="flex flex-col gap-4 font-medium">
              <span className="font-bold text-xl mb-2 text-[#404040]">O nás</span>
              <Link href="#o-nas" className="opacity-70 hover:opacity-100 transition-opacity">Příběh STOLBAU</Link>
              <Link href="#postup" className="opacity-70 hover:opacity-100 transition-opacity">Postup spolupráce</Link>
              <Link href="#faq" className="opacity-70 hover:opacity-100 transition-opacity">FAQ</Link>
              <Link href="#kontakt" className="opacity-70 hover:opacity-100 transition-opacity">Kontakt</Link>
            </div>
          </div>
        </div>
        <div className="max-w-[1400px] mx-auto mt-12 md:mt-20 pt-6 md:pt-8 border-t border-[#D9D9D9] flex flex-col md:flex-row justify-between items-center gap-4 md:gap-6">
          <div className="text-sm opacity-50 font-medium">
            © {new Date().getFullYear()} STOLBAU. Všechna práva vyhrazena.
          </div>
          <div className="flex gap-6 text-sm font-bold opacity-70">
            <Link href="#" className="hover:opacity-100 transition-opacity">Instagram</Link>
            <Link href="#" className="hover:opacity-100 transition-opacity">LinkedIn</Link>
          </div>
        </div>
      </motion.footer>
    </main>
  );
}

