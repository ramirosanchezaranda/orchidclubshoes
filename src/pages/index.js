import { useState, useEffect, useRef } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';
import Head from 'next/head';
import Script from 'next/script';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SphereAnimation from '../components/SphereAnimation';

export default function Home() {
  // State for tracking scroll and animations
  const [scrollProgress, setScrollProgress] = useState(0);
  // Estado para el control del slider
  const [images, setImages] = useState([
    "/images/zap1.webp",
    "/images/zap2.jpeg",
    "/images/zap3.jpeg",
    "/images/zap4.jpeg",
    "/images/zap5.avif",
    "/images/zap6.webp",
  ]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [sliderKey, setSliderKey] = useState(Date.now());
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const sphereRef = useRef(null);

  // Función para cambiar slides
  const changeSlide = (direction) => {
    const newSlide = (currentSlide + direction + images.length) % images.length;
    setCurrentSlide(newSlide);
    setSliderKey(Date.now()); // Forzar rerenderizado
  };

  // Auto avance del slider cada 6 segundos
  useEffect(() => {
    const interval = setInterval(() => {
      changeSlide(1);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  // Debug para ver si el slider está cambiando
  useEffect(() => {
    console.log(`Current slide changed to: ${currentSlide}`);
  }, [currentSlide]);

  // Scroll progress tracking
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Efecto para manejar el movimiento del mouse
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (sphereRef.current) {
        // Normalizar la posición del mouse
        const x = (e.clientX / window.innerWidth) * 2 - 1;
        const y = (e.clientY / window.innerHeight) * 2 - 1;
        
        // Actualizar SphereAnimation con la posición del mouse
        sphereRef.current.updateFromMousePosition(x, y);
      }
    };
    
    // Agregar event listener
    window.addEventListener('mousemove', handleMouseMove);
    
    // Cleanup
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);
  
  // Efecto para manejar los cambios de slide
  useEffect(() => {
    if (sphereRef.current) {
      // Aumentar la deformación y velocidad de rotación al cambiar de slide
      sphereRef.current.updateParams(0.5 + currentSlide * 0.1, 3 + currentSlide);
    }
  }, [currentSlide]);

  // Shared animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.8,
        ease: [0.165, 0.84, 0.44, 1]
      }
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  // Component for animated sections
  const AnimatedSection = ({ children, className }) => {
    const controls = useAnimation();
    const sectionRef = useRef(null);
    const inView = useInView(sectionRef, { once: true, threshold: 0.2 });
    
    useEffect(() => {
      if (inView) {
        controls.start('visible');
      }
    }, [controls, inView]);
    
    return (
      <motion.section
        ref={sectionRef}
        initial="hidden"
        animate={controls}
        variants={fadeInUp}
        className={className}
      >
        {children}
      </motion.section>
    );
  };

  // CTA Button Component
  const CTAButton = ({ text, primary, href, className }) => (
    <motion.a
      href={href || "#"}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
      className={`px-8 py-3 rounded-full font-medium transition-all ${
        primary 
          ? 'bg-accent-orange text-neutral-bg shadow-lg hover:shadow-xl' 
          : 'bg-transparent border-2 border-neutral-text text-neutral-text hover:bg-neutral-text hover:text-neutral-bg'
      } ${className}`}
    >
      {text}
    </motion.a>
  );

  return (
    <div className="min-h-screen bg-neutral-bg text-neutral-text overflow-hidden font-sans-primary">
      {/* Progress bar */}
      <div 
        className="fixed top-0 left-0 h-1 bg-accent-blue z-50" 
        style={{ width: `${scrollProgress}%` }}
      />

      <Header />

      <main className="overflow-x-hidden pt-16">
        {/* Hero Section */}
        <section className="relative min-h-[calc(100vh-4rem)] py-2 overflow-hidden">
          <div className="max-w-[85%] mx-auto">
            {/* Grid para el hero section */}
            <div className="hero-parent-grid">
              {/* Grid 1 - Título, spans y slider */}
              <motion.div 
                className="hero-grid-1 p-6 sm:p-8 md:p-10"
                variants={fadeInUp}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.2, duration: 0.5 }}
              >
                {/* SphereAnimation como fondo dentro del grid 1 */}
                <div className="absolute inset-0 rounded-16 overflow-hidden -z-10 sphere-container">
                  <SphereAnimation 
                    width="130%" 
                    height="130%" 
                    sphereColor={0xFF6B35} 
                    lightColor={0x4ECDC4} 
                    rotationSpeed={3.0} 
                    deformAmount={0.5}
                    wireframe={true}
                    opacity={0.85}
                    ref={sphereRef}
                  />
                </div>

                <div className="flex flex-col lg:flex-row gap-8 h-full">
                  {/* Lado izquierdo con título y spans */}
                  <div className="lg:w-1/3 sm:w-full">
                    <h1 className="text-4xl font-bold uppercase tracking-tighter mb-4">
                      Orchid Shoes <span className="text-accent-orange">Club</span>
                    </h1>
                    <div className="flex space-x-4 text-sm uppercase font-medium mb-6">
                      <span>únicos</span>
                      <span>indispensables</span>
                      <span>distintos</span>
                    </div>
                    
                    <p className="mb-6 text-sm opacity-80">
                      Bienvenido a Orchid Shoes Club, donde el estilo excepcional se encuentra con la comodidad inigualable.
                    </p>
                  </div>
                  
                  {/* Lado derecho con slider */}
                  <div className="lg:w-2/3 h-full sm:w-full">
                    <div className="h-full rounded-xl overflow-hidden bg-neutral-bg-tertiary/30 relative shine-effect">
                      {/* Slider de imágenes - clave única para forzar rerenderizado */}
                      <div className="absolute inset-0" key={sliderKey}>
                        {/* Única imagen visible en su posición */}
                        <div className="absolute inset-0 flex items-center justify-center p-6">
                          <div className="slider-image-container">
                            <img 
                              src={images[currentSlide]} 
                              alt={`Orchid Shoe ${currentSlide + 1}`} 
                              className="slider-image w-full h-auto md:max-w-[80%] lg:max-w-[70%] object-contain"
                              onError={(e) => {
                                console.error(`Error loading image: ${images[currentSlide]}`);
                                e.target.src = "/images/zap1.webp"; // Imagen de respaldo
                              }}
                            />
                          </div>
                        </div>

                        {/* Indicador de índice del slider */}
                        <div className="absolute top-4 right-4 bg-neutral-bg-secondary/50 px-3 py-1 rounded-full text-xs z-20">
                          {currentSlide + 1} / {images.length}
                        </div>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-neutral-bg-tertiary/30 z-10"></div>
                      <div className="absolute bottom-8 left-8 right-8 text-neutral-text z-20">
                        
                        <div className="flex justify-between items-center">
                          <button 
                            className="h-10 w-10 flex items-center justify-center rounded-full border border-neutral-text/30 hover:bg-accent-orange hover:border-accent-orange transition-all"
                            onClick={() => changeSlide(-1)}
                            aria-label="Previous slide"
                          >
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M19 12H5M12 19l-7-7 7-7"/>
                            </svg>
                          </button>
                          <div className="flex space-x-3">
                            {images.map((_, index) => (
                              <button 
                                key={index}
                                className={`w-3 h-3 rounded-full transition-all cursor-pointer ${
                                  currentSlide === index 
                                    ? "bg-accent-orange scale-110" 
                                    : "bg-neutral-text/30 hover:bg-neutral-text/50"
                                }`}
                                onClick={() => {
                                  setCurrentSlide(index);
                                  setSliderKey(Date.now()); // Fuerza la actualización
                                }}
                                aria-label={`Go to slide ${index + 1}`}
                              ></button>
                            ))}
                          </div>
                          <button 
                            className="h-10 w-10 flex items-center justify-center rounded-full border border-neutral-text/30 hover:bg-accent-orange hover:border-accent-orange transition-all"
                            onClick={() => changeSlide(1)}
                            aria-label="Next slide"
                          >
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M5 12h14M12 5l7 7-7 7"/>
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
            
            {/* Welcome Banner */}
            <div className="mt-6 rounded-inv bg-accent-blue text-neutral-bg py-4 overflow-hidden whitespace-nowrap">
              <div className="animate-marquee inline-block">
                <span className="text-2xl font-bold uppercase tracking-wider px-4">Bienvenido a Orchid Shoes Club</span>
                <span className="text-2xl font-bold uppercase tracking-wider px-4">Bienvenido a Orchid Shoes Club</span>
                <span className="text-2xl font-bold uppercase tracking-wider px-4">Bienvenido a Orchid Shoes Club</span>
                <span className="text-2xl font-bold uppercase tracking-wider px-4">Bienvenido a Orchid Shoes Club</span>
                <span className="text-2xl font-bold uppercase tracking-wider px-4">Bienvenido a Orchid Shoes Club</span>
                <span className="text-2xl font-bold uppercase tracking-wider px-4">Bienvenido a Orchid Shoes Club</span>
                <span className="text-2xl font-bold uppercase tracking-wider px-4">Bienvenido a Orchid Shoes Club</span>
              </div>
            </div>
            
            {/* Features Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
              <div className="lg:col-span-4 p-6 bg-neutral-bg-secondary rounded-2xl">
                <div className="h-40 rounded-xl mb-6 overflow-hidden flex items-center justify-center bg-neutral-bg-tertiary">
                  <img 
                    src="/images/prada_x_adidas_forum_low_triple_black_3.webp" 
                    alt="Featured shoe" 
                    className="h-full w-auto object-contain mix-blend-lighten p-2" 
                  />
                </div>
                <div className="text-center">
                  <h2 className="text-xl font-semibold mb-2">
                    Bienvenido a Orchid Shoes Club
                  </h2>
                  <p className="text-sm text-neutral-text-secondary mb-6">
                    Nos encantamos de ofrecer un servicio de calzado de primera clase a nuestros miembros valiosos.
                  </p>
                  <CTAButton text="Reservar Ahora" primary={true} className="text-sm px-6 py-2 inline-block" />
                </div>
              </div>
              
              <div className="lg:col-span-8">
                <div className="grid grid-cols-2 gap-6 h-full">
                  <div className="bg-neutral-bg-secondary p-6 rounded-2xl">
                    <div className="h-32 rounded-xl mb-4 overflow-hidden flex items-center justify-center bg-neutral-bg-tertiary">
                      <img 
                        src="/images/adidas1.webp" 
                        alt="Premium shoes" 
                        className="w-full object-cover mix-blend-lighten p-2" 
                      />
                    </div>
                    <h3 className="text-lg font-medium uppercase mb-2">Nuestra Colección</h3>
                    <p className="text-sm text-neutral-text-secondary">
                      Explora nuestra exclusiva colección de zapatillas premium hechas con los materiales más finos.
                    </p>
                  </div>
                  
                  <div className="bg-neutral-bg-secondary p-6 rounded-2xl">
                    <div className="h-32 rounded-xl mb-4 overflow-hidden flex items-center justify-center bg-neutral-bg-tertiary">
                      <img 
                        src="/images/adidas2.webp" 
                        alt="Brand showcase" 
                        className="w-full object-contain mix-blend-lighten p-2" 
                      />
                    </div>
                    <h3 className="text-lg font-medium uppercase mb-2">Sobre Nuestra Marca</h3>
                    <p className="text-sm text-neutral-text-secondary">
                      Aprende más sobre nuestro enfoque sostenible en la fabricación de calzado.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        

        {/* Newsletter Section */}
        <section className="py-20 bg-neutral-bg-secondary" id="news">
          <div className="max-w-[85%] mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <div className="h-80 w-full rounded-2xl bg-neutral-bg-tertiary relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <img 
                      src="/images/orchid-collection.jpg" 
                      alt="Feature shoe showcase"
                      className="h-full w-auto object-contain mix-blend-lighten transform hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                </div>
              </div>
              <div className="flex flex-col justify-center">
                <h2 className="text-3xl font-bold uppercase tracking-tighter mb-6">Novedades de Calzado</h2>
                <p className="text-neutral-text-secondary mb-8">
                  Encuentra lo nuevo y suscribete a las últimas noticias y ofertas.
                </p>
                
                <form className="space-y-4">
                  <input
                    type="text"
                    placeholder="Nombre"
                    className="w-full bg-neutral-bg border border-neutral-text/20 rounded-lg p-3 focus:outline-none focus:border-accent-orange"
                  />
                  <input
                    type="email"
                    placeholder="Correo Electrónico"
                    className="w-full bg-neutral-bg border border-neutral-text/20 rounded-lg p-3 focus:outline-none focus:border-accent-orange"
                  />
                  <button className="bg-accent-orange text-neutral-bg font-medium py-3 px-6 rounded-lg w-full hover:bg-accent-orange/90 transition-colors">
                    Suscribirse
                  </button>
                  <p className="text-xs text-neutral-text-secondary">
                    Tus datos serán utilizados de acuerdo con nuestra política de privacidad.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      
      {/* Add Tailwind animation for marquee */}
      <style jsx global>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 20s linear infinite;
        }
      `}</style>
    </div>
  );
}
