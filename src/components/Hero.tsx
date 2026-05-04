import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ChevronDown, Play } from 'lucide-react';
import { Link } from 'react-router-dom';

const slides = [
  {
    id: 1,
    title: 'LUXURY STREETWEAR',
    subtitle: 'REDEFINED',
    description: 'Where urban culture meets high fashion. Discover exclusive pieces crafted for the bold.',
    image: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=1920&q=80',
    cta: 'SHOP NOW',
    link: '/shop?category=streetwear',
  },
  {
    id: 2,
    title: 'ELEGANCE',
    subtitle: 'UNBOUND',
    description: 'Women\'s collection featuring timeless designs and contemporary silhouettes.',
    image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1920&q=80',
    cta: 'EXPLORE WOMEN',
    link: '/shop?category=women',
  },
  {
    id: 3,
    title: 'LIMITED',
    subtitle: 'EDITIONS',
    description: 'Exclusive drops. Limited quantities. Be part of the select few.',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&q=80',
    cta: 'VIEW DROPS',
    link: '/shop?limited=true',
  },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[currentSlide];

  return (
    <section ref={containerRef} className="relative h-screen overflow-hidden">
      {/* Background Images */}
      {slides.map((s, index) => (
        <motion.div
          key={s.id}
          initial={{ opacity: 0 }}
          animate={{ 
            opacity: currentSlide === index ? 1 : 0,
            scale: currentSlide === index ? 1 : 1.1,
          }}
          transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
          className="absolute inset-0"
          style={{ y: currentSlide === index ? y : 0 }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-lux-black via-lux-black/70 to-transparent z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-lux-black via-transparent to-transparent z-10" />
          <img
            src={s.image}
            alt={s.title}
            className="w-full h-full object-cover"
          />
        </motion.div>
      ))}

      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-grid-pattern z-10 opacity-30 pointer-events-none" />

      {/* Content */}
      <motion.div 
        style={{ opacity }}
        className="relative z-20 h-full flex items-center"
      >
        <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-24">
          <div className="max-w-3xl">
            {/* Slide Counter */}
            <motion.div
              key={`counter-${currentSlide}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-4 mb-6"
            >
              <span className="text-lux-gold font-mono text-sm">
                0{currentSlide + 1}
              </span>
              <div className="w-12 h-[1px] bg-lux-gold" />
              <span className="text-lux-silver/60 font-mono text-sm">
                0{slides.length}
              </span>
            </motion.div>

            {/* Title */}
            <div className="overflow-hidden">
              <motion.h1
                key={`title-${currentSlide}`}
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.4, 0, 0.2, 1] }}
                className="font-display text-5xl sm:text-7xl lg:text-8xl font-bold text-lux-light leading-none"
              >
                {slide.title}
              </motion.h1>
            </div>

            <div className="overflow-hidden">
              <motion.h2
                key={`subtitle-${currentSlide}`}
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
                className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold text-lux-gold leading-none mt-2"
              >
                {slide.subtitle}
              </motion.h2>
            </div>

            {/* Description */}
            <motion.p
              key={`desc-${currentSlide}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lux-silver text-lg mt-6 max-w-xl"
            >
              {slide.description}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              key={`cta-${currentSlide}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-wrap gap-4 mt-8"
            >
              <Link
                to={slide.link}
                className="group inline-flex items-center gap-2 px-8 py-4 bg-lux-gold text-lux-black font-mono text-sm font-bold hover:bg-white transition-all"
              >
                {slide.cta}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <button className="inline-flex items-center gap-2 px-8 py-4 border border-lux-light text-lux-light font-mono text-sm hover:bg-lux-light hover:text-lux-black transition-all">
                <Play className="w-4 h-4" />
                WATCH SHOWREEL
              </button>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Slide Indicators */}
      <div className="absolute bottom-12 left-4 sm:left-6 lg:left-12 xl:left-24 z-20 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-1 transition-all duration-500 ${
              currentSlide === index ? 'w-12 bg-lux-gold' : 'w-6 bg-lux-silver/30 hover:bg-lux-silver/50'
            }`}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-12 right-4 sm:right-6 lg:right-12 xl:right-24 z-20"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-lux-silver/60"
        >
          <span className="text-xs font-mono tracking-widest rotate-90 origin-center translate-x-4">
            SCROLL
          </span>
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.div>

      {/* Side Text */}
      <div className="absolute right-4 sm:right-6 lg:right-12 top-1/2 -translate-y-1/2 z-20 hidden lg:block">
        <span className="text-lux-silver/20 font-mono text-xs tracking-[0.3em] rotate-90 origin-center block whitespace-nowrap">
          RIFA'S LUXURY FASHION HOUSE • EST. 2024
        </span>
      </div>
    </section>
  );
}
