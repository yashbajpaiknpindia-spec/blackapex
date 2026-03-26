/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, 
  X, 
  ArrowRight, 
  MessageSquare, 
  Phone, 
  Mail, 
  Linkedin, 
  Facebook, 
  Instagram, 
  ChevronRight,
  ChevronLeft,
  Star,
  Users,
  Target,
  Layers,
  Zap,
  TrendingUp,
  CheckCircle2,
  Calendar
} from 'lucide-react';
import { cn } from './lib/utils';

// --- Constants ---
const BUSINESS = {
  phone: '+91 9839600646',
  whatsapp: 'https://wa.me/919839600646',
  email: 'business@theblackapexconsultancy.com',
  linkedin: 'https://www.linkedin.com/company/the-black-apex-consultancy/',
  facebook: 'https://www.facebook.com/share/1CW5ZXtsXc/',
  instagram: 'https://www.instagram.com/theblackapexconsultancy',
  additionalPhones: ['+91 630749 6463', '+91 94513 68275']
};

const NAV_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'Solutions', href: '#solutions' },
  { name: 'About', href: '#about' },
  { name: 'Insights', href: '#insights' },
  { name: 'Contact', href: '#contact' },
];

const ADVANTAGES = [
  {
    title: 'FOUNDER-CENTRIC',
    description: 'We speak the language of founders and build solutions for real growth.',
    icon: Target
  },
  {
    title: 'SCALE-READY SYSTEMS',
    description: 'Infrastructure designed for 10x growth.',
    icon: Layers
  },
  {
    title: 'PRECISION STRATEGY',
    description: 'Data-driven diagnosis & revenue leak detection.',
    icon: Zap
  },
  {
    title: 'EXIT & CAPITAL READY',
    description: 'We build businesses investors trust.',
    icon: TrendingUp
  }
];

const FRAMEWORK = [
  { step: '01', title: 'Strategic Diagnosis', desc: 'Deep dive into your current operations and market position.' },
  { step: '02', title: 'Market Positioning', desc: 'Defining your unique value proposition and competitive edge.' },
  { step: '03', title: 'Revenue Architecture', desc: 'Designing high-conversion sales and pricing models.' },
  { step: '04', title: 'Operational Structure', desc: 'Building the systems that allow for seamless scaling.' },
  { step: '05', title: 'Brand Authority', desc: 'Establishing your firm as the undisputed market leader.' },
  { step: '06', title: 'Strategic Oversight', desc: 'Ongoing monitoring and refinement for sustained growth.' }
];

const SOLUTIONS = [
  {
    title: 'Apex Strategy Suite',
    items: ['Business blueprinting', 'Growth roadmap', 'Competitive positioning', 'Capital efficiency planning']
  },
  {
    title: 'Operational Excellence & Systems',
    items: ['Operational audits', 'Workflow streamlining', 'Bottleneck removal', 'Scaling infrastructure']
  },
  {
    title: 'Brand & Market Authority',
    items: ['Founder positioning', 'Premium brand building', 'Reputation systems', 'High-ticket positioning']
  }
];

const INSIGHTS = [
  { 
    title: 'Scaling Without Chaos', 
    date: 'March 15, 2026', 
    excerpt: 'How to maintain quality and culture while growing at 10x speeds.',
    image: '1460925895917-afdab827c52f'
  },
  { 
    title: 'Revenue Architecture Explained', 
    date: 'March 10, 2026', 
    excerpt: 'The hidden leaks in your pricing model that are costing you millions.',
    image: '1551288049-bebda4e38f71'
  },
  { 
    title: 'Why Most Startups Stall', 
    date: 'March 05, 2026', 
    excerpt: 'Identifying the structural bottlenecks that prevent the leap to mid-market.',
    image: '1507679799987-c73779587ccf'
  }
];

const TESTIMONIALS = [
  { name: 'Siddharth Mehta', role: 'CEO, TechFlow Systems', text: 'The Black Apex transformed our chaotic growth into a systematic machine. Our revenue doubled in 8 months through their precision scaling framework.' },
  { name: 'Ananya Kapoor', role: 'Founder, Luxe Living', text: 'Their strategy helped us pivot to a high-ticket model that actually works. They are not just consultants; they are architects of business success.' },
  { name: 'Vikram Singh', role: 'Director, Apex Logistics', text: 'The operational audit revealed bottlenecks we didn\'t even know existed. We are now truly scale-ready and operationally lean.' },
  { name: 'Rajesh Khanna', role: 'MD, Khanna Enterprises', text: 'Professionalism at its peak. Their exit strategy planning added significant valuation to our firm before the acquisition.' },
  { name: 'Priya Sharma', role: 'CEO, Bloom Digital', text: 'The level of insight provided by The Black Apex is unparalleled. They helped us build a brand authority that commands market respect.' },
  { name: 'Arjun Reddy', role: 'Founder, FinTech Solutions', text: 'Scaling a fintech startup is complex, but their systems-first approach made it manageable and highly profitable.' },
  { name: 'Meera Deshmukh', role: 'Director, Heritage Hotels', text: 'They restructured our entire operational workflow, leading to a 40% increase in efficiency within the first quarter.' },
  { name: 'Sanjay Gupta', role: 'CEO, Global Manufacturing', text: 'Their precision strategy is what every legacy business needs to transition into the modern digital economy.' },
  { name: 'Neha Verma', role: 'Founder, EcoStyle', text: 'The Black Apex helped us define our market positioning with such clarity that our conversion rates tripled almost overnight.' },
  { name: 'Amit Patel', role: 'MD, Patel Group', text: 'A truly premium experience. Their consulting is an investment that pays for itself many times over.' }
];

// --- Components ---

const SectionHeading = ({ title, subtitle, light = false }: { title: string, subtitle?: string, light?: boolean }) => (
  <div className="mb-12 md:mb-16 text-center">
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={cn("text-2xl sm:text-3xl md:text-4xl font-serif mb-4 leading-[1.1]", light ? "text-brand-black" : "text-brand-white")}
    >
      {title}
    </motion.h2>
    <motion.div 
      initial={{ width: 0 }}
      whileInView={{ width: 80 }}
      viewport={{ once: true }}
      className="h-px bg-brand-gold mx-auto mb-6"
    />
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className={cn("max-w-2xl mx-auto uppercase tracking-widest text-xs", light ? "text-brand-black/60" : "text-brand-white/60")}
      >
        {subtitle}
      </motion.p>
    )}
  </div>
);

const Button = ({ 
  children, 
  variant = 'primary', 
  className, 
  href, 
  onClick,
  type = 'button'
}: { 
  children: React.ReactNode, 
  variant?: 'primary' | 'secondary' | 'outline', 
  className?: string,
  href?: string,
  onClick?: () => void,
  type?: 'button' | 'submit' | 'reset'
}) => {
  const baseStyles = "px-8 py-4 uppercase tracking-[0.2em] text-xs font-semibold transition-all duration-300 flex items-center justify-center gap-2 group";
  const variants = {
    primary: "bg-brand-gold text-brand-black hover:bg-brand-gold-soft",
    secondary: "bg-brand-rich-black text-brand-white hover:bg-brand-divider border border-brand-divider",
    outline: "border border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-brand-black"
  };

  const content = (
    <>
      {children}
      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
    </>
  );

  if (href) {
    return (
      <a href={href} className={cn(baseStyles, variants[variant], className)}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={cn(baseStyles, variants[variant], className)}>
      {content}
    </button>
  );
};

const TestimonialSlider = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative max-w-4xl mx-auto px-6">
      <div className="overflow-hidden min-h-[300px] flex items-center">
        <motion.div
          key={index}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.5 }}
          className="text-center w-full"
        >
          <div className="flex justify-center mb-8">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 text-brand-gold fill-brand-gold mx-0.5" />
            ))}
          </div>
          <p className="text-lg md:text-2xl font-serif italic mb-8 leading-relaxed text-brand-white">
            "{TESTIMONIALS[index].text}"
          </p>
          <h4 className="text-brand-gold font-serif tracking-widest uppercase text-sm mb-1">
            {TESTIMONIALS[index].name}
          </h4>
          <p className="text-brand-white/40 text-[10px] uppercase tracking-[0.2em]">
            {TESTIMONIALS[index].role}
          </p>
        </motion.div>
      </div>
      <div className="flex justify-center gap-2 mt-12">
        {TESTIMONIALS.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            aria-label={`Go to testimonial ${i + 1}`}
            className={cn(
              "w-1.5 h-1.5 rounded-full transition-all duration-300",
              i === index ? "bg-brand-gold w-6" : "bg-brand-divider"
            )}
          />
        ))}
      </div>
    </div>
  );
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen selection:bg-brand-gold selection:text-brand-black">
      {/* Navigation */}
      <nav className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-500 py-6 px-6 md:px-12 flex items-center justify-between",
        scrolled ? "bg-brand-black/95 backdrop-blur-md border-b border-brand-divider py-4" : "bg-transparent"
      )}>
        <a href="#home" className="text-xl md:text-2xl font-serif tracking-[0.3em] text-brand-white">
          THE BLACK <span className="text-brand-gold">APEX</span>
        </a>

        <div className="hidden md:flex items-center gap-10">
          {NAV_LINKS.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-[10px] uppercase tracking-[0.3em] text-brand-white/70 hover:text-brand-gold transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-brand-gold transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          <Button variant="outline" className="px-6 py-2" href={BUSINESS.whatsapp}>
            Inquire
          </Button>
        </div>

        <button className="md:hidden text-brand-white" onClick={() => setIsMenuOpen(true)}>
          <Menu className="w-6 h-6" />
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] bg-brand-black flex flex-col p-8"
          >
            <div className="flex justify-end mb-12">
              <button onClick={() => setIsMenuOpen(false)}>
                <X className="w-8 h-8 text-brand-gold" />
              </button>
            </div>
            <div className="flex flex-col gap-8">
              {NAV_LINKS.map((link, i) => (
                <motion.a 
                  key={link.name} 
                  href={link.href} 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-2xl font-serif tracking-widest text-brand-white hover:text-brand-gold transition-colors"
                >
                  {link.name}
                </motion.a>
              ))}
            </div>

            {/* Growth Chart Animation in Menu */}
            <div className="my-16 flex items-end justify-between h-32 gap-2 px-4">
              {[40, 60, 45, 75, 65, 90, 80, 100].map((height, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: `${height}%`, opacity: 1 }}
                  transition={{ delay: 0.5 + i * 0.08, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                  className="flex-1 bg-gradient-to-t from-brand-gold/5 to-brand-gold/40 border-t border-brand-gold/60 rounded-t-sm shadow-[0_-5px_15px_rgba(198,168,107,0.1)]"
                />
              ))}
            </div>

            <div className="mt-auto flex flex-col gap-4">
              <Button href={BUSINESS.whatsapp}>WhatsApp Us</Button>
              <div className="flex gap-6 justify-center mt-8">
                <a href={BUSINESS.linkedin} className="text-brand-white/50 hover:text-brand-gold"><Linkedin /></a>
                <a href={BUSINESS.instagram} className="text-brand-white/50 hover:text-brand-gold"><Instagram /></a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-12 md:pt-0 md:pb-0">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-brand-black/70 z-10" />
          <img 
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2070" 
            alt="Luxury Office" 
            className="w-full h-full object-cover grayscale brightness-50"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="relative z-20 text-center px-6 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-brand-gold uppercase tracking-[0.5em] text-[10px] mb-6 block">
              Premium Business Strategy
            </span>
            <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-serif text-brand-white mb-8 leading-[1.1]">
              WE ARCHITECT <br /> BUSINESSES THAT <span className="text-brand-gold italic">SCALE</span>
            </h1>
            <p className="text-brand-white/70 text-sm md:text-lg max-w-2xl mx-auto mb-12 leading-relaxed font-light">
              Strategy. Structure. Execution. We partner with founders and leadership teams to design scalable business systems, eliminate growth chaos, and build market-leading companies.
            </p>
            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
              <Button href={BUSINESS.whatsapp} className="w-full md:w-auto">
                Start Strategy Conversation
              </Button>
              <Button variant="secondary" href={`mailto:${BUSINESS.email}`} className="w-full md:w-auto">
                Book Consultation
              </Button>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[8px] uppercase tracking-[0.3em] text-brand-white/30">Scroll to explore</span>
          <div className="w-px h-12 bg-gradient-to-b from-brand-gold to-transparent" />
        </motion.div>
      </section>

      {/* Advantage Section */}
      <section className="py-24 px-6 md:px-12 bg-brand-rich-black">
        <div className="max-w-7xl mx-auto">
          <SectionHeading 
            title="The Black Apex Advantage" 
            subtitle="Why the world's most ambitious founders choose us" 
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {ADVANTAGES.map((item, idx) => (
              <motion.div 
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group p-8 bg-brand-black border border-brand-divider hover:border-brand-gold transition-all duration-500"
              >
                <item.icon className="w-10 h-10 text-brand-gold mb-6 transition-transform duration-500 group-hover:scale-110" />
                <h3 className="text-lg font-serif mb-4 text-brand-white group-hover:text-brand-gold transition-colors">
                  {item.title}
                </h3>
                <p className="text-brand-white/50 text-xs leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Framework Section */}
      <section className="py-24 px-6 md:px-12 bg-brand-black">
        <div className="max-w-7xl mx-auto">
          <SectionHeading 
            title="The Apex Framework" 
            subtitle="Our 6-step methodology for exponential growth" 
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-12">
            {FRAMEWORK.map((item, idx) => (
              <motion.div 
                key={item.step}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex gap-6"
              >
                <span className="text-4xl font-serif text-brand-gold/20 leading-none">{item.step}</span>
                <div>
                  <h4 className="text-lg font-serif mb-3 text-brand-white">{item.title}</h4>
                  <p className="text-brand-white/40 text-xs leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section id="solutions" className="py-24 px-6 md:px-12 bg-brand-rich-black">
        <div className="max-w-7xl mx-auto">
          <SectionHeading 
            title="Our Solutions" 
            subtitle="Tailored ecosystems for high-performance businesses" 
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {SOLUTIONS.map((sol, idx) => (
              <motion.div 
                key={sol.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-brand-black p-10 border border-brand-divider flex flex-col"
              >
                <h3 className="text-xl font-serif mb-8 text-brand-gold">{sol.title}</h3>
                <ul className="space-y-4 mb-12 flex-grow">
                  {sol.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-xs text-brand-white/60">
                      <CheckCircle2 className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Button variant="outline" className="w-full" href={BUSINESS.whatsapp}>
                  Inquire Now
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6 md:px-12 bg-brand-black overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-brand-gold uppercase tracking-[0.4em] text-[10px] mb-4 block">Our Philosophy</span>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-serif mb-8 leading-[1.1]">
              WE EXIST TO <br /> ELIMINATE <br /> <span className="text-brand-gold italic">GROWTH CHAOS</span>
            </h2>
            <div className="space-y-6 text-brand-white/60 text-sm leading-relaxed font-light">
              <p>
                The Black Apex Consultancy was founded on a singular premise: that growth without systems is merely a prelude to collapse. We don't just provide advice; we architect the very infrastructure of your success.
              </p>
              <p>
                Our mission is to empower visionaries with the structural integrity required to scale. We believe in precision over volume, and execution over theory. Our vision is to be the silent engine behind the next generation of market leaders.
              </p>
              <p>
                In an era of noise, we provide the signal. We are the partners for those who seek the apex of their industry.
              </p>
            </div>
            <div className="mt-10 flex gap-12">
              <div>
                <div className="text-3xl font-serif text-brand-gold mb-1">10X</div>
                <div className="text-[10px] uppercase tracking-widest text-brand-white/40">Scale Potential</div>
              </div>
              <div>
                <div className="text-3xl font-serif text-brand-gold mb-1">100+</div>
                <div className="text-[10px] uppercase tracking-widest text-brand-white/40">Systems Built</div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -inset-4 border border-brand-gold/20 rounded-full animate-pulse" />
            <img 
              src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=2071" 
              alt="Founder" 
              className="w-full aspect-square object-cover grayscale brightness-75 border border-brand-divider"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-6 right-6 bg-brand-gold p-6 text-brand-black max-w-[200px]">
              <p className="text-[10px] uppercase font-bold tracking-widest mb-2">The Apex Vision</p>
              <p className="text-xs italic">"Strategy is not a document; it is a living system."</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 md:px-12 bg-brand-rich-black">
        <div className="max-w-7xl mx-auto">
          <SectionHeading title="Client Success" subtitle="Voices from the Apex" />
          <TestimonialSlider />
        </div>
      </section>

      {/* Insights Section */}
      <section id="insights" className="py-24 px-6 md:px-12 bg-brand-black">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="text-left">
              <h2 className="text-3xl md:text-4xl font-serif mb-4">Apex Insights</h2>
              <div className="h-px w-20 bg-brand-gold mb-6" />
              <p className="text-brand-white/40 uppercase tracking-widest text-[10px]">Strategic intelligence for the modern founder</p>
            </div>
            <Button variant="outline" className="px-6 py-2">View All Posts</Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {INSIGHTS.map((post, idx) => (
              <motion.article 
                key={post.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="aspect-video bg-brand-divider mb-6 overflow-hidden">
                  <img 
                    src={`https://images.unsplash.com/photo-${post.image}?auto=format&fit=crop&q=80&w=800`} 
                    alt={post.title}
                    className="w-full h-full object-cover grayscale group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                </div>
                <span className="text-brand-gold text-[10px] uppercase tracking-widest mb-3 block">{post.date}</span>
                <h3 className="text-xl font-serif text-brand-white mb-4 group-hover:text-brand-gold transition-colors">{post.title}</h3>
                <p className="text-brand-white/50 text-xs leading-relaxed mb-6">{post.excerpt}</p>
                <a href="#" className="text-brand-white text-[10px] uppercase tracking-[0.3em] flex items-center gap-2 group-hover:gap-4 transition-all">
                  Read Article <ChevronRight className="w-3 h-3" />
                </a>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 md:px-12 bg-brand-rich-black">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-serif mb-8">INITIATE <br /> THE <span className="text-brand-gold italic">ASCENT</span></h2>
            <p className="text-brand-white/60 mb-12 max-w-md text-sm leading-relaxed">
              Ready to architect your business for the next level? Contact our strategy team for a confidential consultation.
            </p>

            <div className="space-y-8">
              <div className="flex flex-col gap-8">
                <a href={`tel:${BUSINESS.phone.replace(/\s/g, '')}`} className="flex items-center gap-6 group">
                  <div className="w-12 h-12 rounded-full border border-brand-divider flex items-center justify-center group-hover:border-brand-gold transition-colors">
                    <Phone className="w-5 h-5 text-brand-gold" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-brand-white/40 mb-1">Primary Call / WhatsApp</p>
                    <p className="text-brand-white group-hover:text-brand-gold transition-colors">{BUSINESS.phone}</p>
                  </div>
                </a>
                {BUSINESS.additionalPhones.map(num => (
                  <a key={num} href={`tel:${num.replace(/\s/g, '')}`} className="flex items-center gap-6 group">
                    <div className="w-12 h-12 rounded-full border border-brand-divider flex items-center justify-center group-hover:border-brand-gold transition-colors">
                      <Phone className="w-5 h-5 text-brand-gold" />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-brand-white/40 mb-1">Additional Contact</p>
                      <p className="text-brand-white group-hover:text-brand-gold transition-colors">{num}</p>
                    </div>
                  </a>
                ))}
              </div>
              <a href={`mailto:${BUSINESS.email}`} className="flex items-center gap-6 group">
                <div className="w-12 h-12 rounded-full border border-brand-divider flex items-center justify-center group-hover:border-brand-gold transition-colors">
                  <Mail className="w-5 h-5 text-brand-gold" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-brand-white/40 mb-1">Email Us</p>
                  <p className="text-brand-white group-hover:text-brand-gold transition-colors">{BUSINESS.email}</p>
                </div>
              </a>
            </div>

            <div className="flex gap-6 mt-16">
              <a href={BUSINESS.linkedin} className="w-10 h-10 border border-brand-divider flex items-center justify-center text-brand-white/50 hover:text-brand-gold hover:border-brand-gold transition-all"><Linkedin className="w-4 h-4" /></a>
              <a href={BUSINESS.facebook} className="w-10 h-10 border border-brand-divider flex items-center justify-center text-brand-white/50 hover:text-brand-gold hover:border-brand-gold transition-all"><Facebook className="w-4 h-4" /></a>
              <a href={BUSINESS.instagram} className="w-10 h-10 border border-brand-divider flex items-center justify-center text-brand-white/50 hover:text-brand-gold hover:border-brand-gold transition-all"><Instagram className="w-4 h-4" /></a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-brand-black p-10 border border-brand-divider"
          >
            <form 
              className="space-y-6" 
              onSubmit={(e) => {
                e.preventDefault();
                const form = e.currentTarget;
                const formData = new FormData(form);
                const name = formData.get('name') as string || 'Not provided';
                const email = formData.get('email') as string || 'Not provided';
                const company = formData.get('company') as string || 'Not provided';
                const message = formData.get('message') as string || 'Not provided';
                
                const whatsappMessage = `New Website Enquiry\n\nName: ${name}\nEmail: ${email}\nCompany: ${company}\nMessage: ${message}`;
                const encodedMessage = encodeURIComponent(whatsappMessage);
                const whatsappUrl = `https://wa.me/${BUSINESS.phone.replace(/\+/g, '').replace(/\s/g, '')}?text=${encodedMessage}`;
                
                window.open(whatsappUrl, '_blank');
                form.reset();
              }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-brand-white/40">Full Name</label>
                  <input name="name" required type="text" className="w-full bg-brand-rich-black border border-brand-divider p-4 text-brand-white focus:border-brand-gold outline-none transition-colors" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-brand-white/40">Email Address</label>
                  <input name="email" required type="email" className="w-full bg-brand-rich-black border border-brand-divider p-4 text-brand-white focus:border-brand-gold outline-none transition-colors" placeholder="john@company.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-brand-white/40">Company Name</label>
                <input name="company" type="text" className="w-full bg-brand-rich-black border border-brand-divider p-4 text-brand-white focus:border-brand-gold outline-none transition-colors" placeholder="Acme Corp" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-brand-white/40">Message</label>
                <textarea name="message" required rows={4} className="w-full bg-brand-rich-black border border-brand-divider p-4 text-brand-white focus:border-brand-gold outline-none transition-colors" placeholder="How can we help you scale?"></textarea>
              </div>
              <Button type="submit" className="w-full">
                Send Inquiry
              </Button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 md:px-12 bg-brand-black border-t border-brand-divider">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-xl font-serif tracking-[0.3em] text-brand-white">
            THE BLACK <span className="text-brand-gold">APEX</span>
          </div>
          
          <div className="flex flex-wrap justify-center gap-8">
            {NAV_LINKS.map(link => (
              <a key={link.name} href={link.href} className="text-[10px] uppercase tracking-widest text-brand-white/40 hover:text-brand-gold transition-colors">
                {link.name}
              </a>
            ))}
          </div>

          <p className="text-[10px] uppercase tracking-widest text-brand-white/20">
            © 2026 The Black Apex Consultancy
          </p>
        </div>
      </footer>

      {/* Bottom Navigation Menu */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] w-[90%] max-w-md">
        <motion.div 
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1, type: 'spring', damping: 20 }}
          className="bg-brand-black/80 backdrop-blur-xl border border-brand-gold/20 rounded-full p-2 flex items-center justify-around shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
        >
          <a 
            href="#home" 
            className="flex flex-col items-center gap-1 p-2 text-brand-white/60 hover:text-brand-gold transition-colors group"
            aria-label="Home"
          >
            <Target className="w-5 h-5 group-hover:scale-110 transition-transform" />
            <span className="text-[8px] uppercase tracking-widest">Home</span>
          </a>
          <a 
            href={BUSINESS.whatsapp} 
            className="flex flex-col items-center gap-1 p-2 text-[#25D366] hover:scale-110 transition-transform"
            aria-label="WhatsApp"
          >
            <MessageSquare className="w-6 h-6" />
            <span className="text-[8px] uppercase tracking-widest text-brand-white/60">WhatsApp</span>
          </a>
          <div className="w-12 h-12 bg-brand-gold rounded-full flex items-center justify-center -mt-8 shadow-lg shadow-brand-gold/20 hover:scale-110 transition-transform cursor-pointer group">
            <a href="#contact" aria-label="Contact Now">
              <Zap className="w-6 h-6 text-brand-black fill-brand-black" />
            </a>
          </div>
          <a 
            href={`tel:${BUSINESS.phone.replace(/\s/g, '')}`} 
            className="flex flex-col items-center gap-1 p-2 text-brand-gold hover:scale-110 transition-transform"
            aria-label="Call Us"
          >
            <Phone className="w-5 h-5" />
            <span className="text-[8px] uppercase tracking-widest text-brand-white/60">Call</span>
          </a>
          <a 
            href={`mailto:${BUSINESS.email}`} 
            className="flex flex-col items-center gap-1 p-2 text-brand-white/60 hover:text-brand-gold transition-colors group"
            aria-label="Email Us"
          >
            <Mail className="w-5 h-5 group-hover:scale-110 transition-transform" />
            <span className="text-[8px] uppercase tracking-widest">Email</span>
          </a>
        </motion.div>
      </div>
    </div>
  );
}
