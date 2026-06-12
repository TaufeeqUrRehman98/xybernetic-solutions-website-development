import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  HiCodeBracket,
  HiShoppingCart,
  HiShieldCheck,
  HiChevronDown,
  HiChevronRight,
  HiBars3,
  HiXMark,
  HiCheckCircle,
} from 'react-icons/hi2'
import {
  BiLogoGithub,
  BiLogoLinkedin,
  BiLogoTwitter,
  BiLogoInstagram,
} from 'react-icons/bi'

gsap.registerPlugin(ScrollTrigger)

// ─────────────────────────────────────────────
// ANIMATION VARIANTS
// ─────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 70 },
  visible: {
    opacity: 1, y: 0,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as [number,number,number,number] }
  }
}



const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.05 }
  }
}

const slideLeft = {
  hidden: { opacity: 0, x: -70 },
  visible: {
    opacity: 1, x: 0,
    transition: { duration: 1, ease: [0.22, 1, 0.36, 1] as [number,number,number,number] }
  }
}

const slideRight = {
  hidden: { opacity: 0, x: 70 },
  visible: {
    opacity: 1, x: 0,
    transition: { duration: 1, ease: [0.22, 1, 0.36, 1] as [number,number,number,number] }
  }
}

const scaleIn = {
  hidden: { opacity: 0, scale: 0.90 },
  visible: {
    opacity: 1, scale: 1,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] as [number,number,number,number] }
  }
}

// ─────────────────────────────────────────────
// STATIC DATA
// ─────────────────────────────────────────────
const services = [
  {
    icon: HiCodeBracket,
    title: 'Next-Gen Web Applications',
    tag: 'NEXT.JS · REACT · TAILWIND',
    description: 'Static Site Generation eliminates traditional server-side attack surfaces — no exposed databases, no remote code execution vectors. Combined with GSAP animations and edge-delivered performance, your site dominates Core Web Vitals while offering zero traditional CMS vulnerabilities.',
    controls: [
      'Content Security Policy (CSP) enforced',
      'Subresource Integrity (SRI) on all scripts',
      'Automated dependency scanning via Snyk',
    ]
  },
  {
    icon: HiShoppingCart,
    title: 'Secure E-Commerce Ecosystems',
    tag: 'SHOPIFY · WOOCOMMERCE · NODE.JS',
    description: 'E-commerce platforms are prime Magecart and carding attack targets. We build hardened checkout pipelines with CSRF token enforcement, PCI-DSS compliant payment tokenisation, and anti-velocity rate limiting that neutralises credential stuffing before it reaches your database.',
    controls: [
      'Magecart / JS skimmer detection',
      'IDOR vulnerability mitigation on order IDs',
      'Penetration testing before every go-live',
    ]
  },
  {
    icon: HiShieldCheck,
    title: 'Security Retainers & Maintenance',
    tag: 'CLOUDFLARE · WAF · MONITORING',
    description: 'Threats don\'t pause after launch. Our retainer clients receive continuous WAF rule updates, real-time API abuse monitoring, automated malware scanning, and monthly audit reports — blocking SQL injection, XSS payloads, and DDoS at the Cloudflare network edge before any request reaches your application layer.',
    controls: [
      'OWASP Top 10 WAF rules — updated monthly',
      'DDoS mitigation via Cloudflare Anycast',
      'Monthly security posture report delivered',
    ]
  }
]

const processSteps = [
  { num: '01', title: 'DISCOVERY CALL', desc: 'We map your business goals, existing infrastructure, and threat surface.' },
  { num: '02', title: 'THREAT MODELLING', desc: 'We identify attack vectors, data flows, and compliance requirements before writing a line of code.' },
  { num: '03', title: 'ARCHITECTURE DESIGN', desc: 'Security-first tech stack selection, system design, and GDPR/compliance planning.' },
  { num: '04', title: 'DEVELOPMENT SPRINT', desc: 'Agile builds with security checkpoints at every merge — no vulnerabilities shipped.', active: true },
  { num: '05', title: 'PENETRATION TESTING', desc: 'Real-world adversarial testing against OWASP Top 10 before any launch.' },
  { num: '06', title: 'DEPLOYMENT & HANDOVER', desc: 'Edge deployment, monitoring setup, and full documentation delivered.' },
]

const projects = [
  { id: 1, title: 'Meridian E-Commerce', location: 'London, UK', type: 'Headless Shopify Build', stat: '12,000 monthly transactions secured', span: 'md:col-span-2' },
  { id: 2, title: 'Fortress SaaS Dashboard', location: 'Austin, TX', type: 'Next.js Web App', stat: 'Zero critical CVEs at launch', span: '' },
  { id: 3, title: 'Verde Retail Hub', location: 'Manchester, UK', type: 'WooCommerce Hardened', stat: 'Magecart-proof checkout', span: '' },
  { id: 4, title: 'Atlas Agency Platform', location: 'New York, NY', type: 'Custom Node.js API', stat: 'OWASP Top 10 cleared', span: '' },
  { id: 5, title: 'Pulse Health Portal', location: 'Birmingham, UK', type: 'GDPR-compliant web app', stat: 'ISO 27001 aligned', span: '' },
]

const testimonials = [
  {
    quote: 'Xybernetic rebuilt our entire checkout pipeline after a carding attack cost us £14,000. Their penetration testing found 7 critical vulnerabilities our previous agency didn\'t even know existed. We\'ve had zero incidents in 8 months since.',
    name: 'Sarah M.',
    role: 'Head of E-Commerce',
    company: 'Maison Retail',
    city: 'London, UK'
  },
  {
    quote: 'They delivered our SaaS dashboard in 11 weeks and handed over a full security audit report alongside it. Our investors asked for ISO 27001 alignment — Xybernetic made it happen without slowing down development.',
    name: 'David K.',
    role: 'CTO',
    company: 'PulseFlow Inc.',
    city: 'Austin, TX'
  },
  {
    quote: 'Our site went from a 47 Lighthouse score to 96 after the rebuild. GDPR compliance was fully baked in — not bolted on. Exactly what we needed as a UK healthcare platform.',
    name: 'Dr. Amara O.',
    role: 'Founder',
    company: 'CareConnect',
    city: 'Birmingham, UK'
  }
]

const faqs = [
  {
    q: 'How is Xybernetic different from a regular web agency?',
    a: 'We architect security into every project from day one. Standard agencies deliver aesthetics. We deliver digital infrastructure hardened against real-world threats.'
  },
  {
    q: 'Do you work with UK-based businesses?',
    a: 'Yes. All UK client projects are GDPR-compliant by architecture, and contracts are executed under our US LLC for full legal accountability.'
  },
  {
    q: 'What is penetration testing and do I need it?',
    a: 'Penetration testing simulates a real cyberattack against your site to find vulnerabilities before criminals do. We include it on all e-commerce builds as standard.'
  },
  {
    q: 'What is the OWASP Top 10?',
    a: 'The OWASP Top 10 is the globally recognised standard of the most critical web application security risks, including SQL Injection, XSS, and Broken Authentication. We mitigate all 10 on every project.'
  },
  {
    q: 'How long does a project take?',
    a: 'Landing pages: 2–3 weeks. Web applications: 6–12 weeks. E-commerce platforms: 8–14 weeks. Timelines include penetration testing.'
  },
  {
    q: 'Can I get a security audit for my existing site?',
    a: 'Absolutely. Our Free Security & Performance Audit is the starting point for most client relationships.'
  },
  {
    q: 'What does GDPR compliance in the build mean?',
    a: 'It means data consent, storage, and processing architecture is planned from the design phase — not retrofitted. Includes cookie consent systems, data minimisation, and right-to-deletion flows.'
  },
  {
    q: 'Do you offer payment plans?',
    a: 'Yes. We offer milestone-based payment structures: 30% on project kick-off, 40% at design approval, 30% on final delivery.'
  },
]

const pricingPlans = [
  {
    name: 'Starter',
    sub: 'Landing Page',
    price: '$1,200 – $2,500',
    tag: 'ONE-TIME',
    featured: false,
    cta: 'Get a Quote',
    features: [
      'Next.js static site',
      'Security headers enforced',
      'GDPR-compliant contact form',
      '95+ Lighthouse score guaranteed',
      '30-day post-launch support',
    ]
  },
  {
    name: 'Growth',
    sub: 'Web Application / E-Commerce',
    price: '$3,500 – $7,000',
    tag: 'ONE-TIME + RETAINER OPTION',
    featured: true,
    badge: 'MOST POPULAR',
    cta: 'Start Your Project',
    features: [
      'Everything in Starter',
      'Headless Shopify or custom Next.js',
      'Penetration testing before launch',
      'OWASP Top 10 full mitigation',
      'CSRF, IDOR, XSS hardening',
      '90-day post-launch support',
    ]
  },
  {
    name: 'Enterprise',
    sub: 'Retainer',
    price: '$199 – $599 / mo',
    tag: 'MONTHLY RECURRING',
    featured: false,
    cta: 'Book a Call',
    features: [
      'Cloudflare WAF management',
      'Monthly security audit report',
      'API abuse monitoring',
      'DDoS mitigation active',
      'Priority response SLA: 4 hrs',
      'Ongoing GEO / AI-SEO monitoring',
    ]
  }
]

const terminalLines = [
  { text: '$ xybernetic --audit --target client-site.com', color: '#94A3B8' },
  { text: '', color: '#94A3B8' },
  { text: '[✓] SSL/TLS certificate........VALID', color: '#00FF87' },
  { text: '[✓] Security headers..........ENFORCED', color: '#00FF87' },
  { text: '[✓] OWASP Top 10..............CLEARED', color: '#00FF87' },
  { text: '[✓] Core Web Vitals...........PASSED (96/100)', color: '#00FF87' },
  { text: '[✓] GDPR compliance...........ALIGNED', color: '#00FF87' },
  { text: '[✗] Missing CSP directive.....FLAGGED', color: '#FF4D6D' },
  { text: '', color: '#94A3B8' },
  { text: '> Generating remediation report...', color: '#00C6FF' },
  { text: '> Report ready. 2 issues found.', color: '#00C6FF' },
]

const heroTerminalLines = [
  '> Running vulnerability scan...',
  '> OWASP Top 10 — CLEAR',
  '> Core Web Vitals — PASSED',
  '> SSL/TLS — ENFORCED',
]

// ─────────────────────────────────────────────
// HELPER COMPONENTS
// ─────────────────────────────────────────────

function TypewriterText({ lines, className = '' }: { lines: string[], className?: string }) {
  const [currentLine, setCurrentLine] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [charIndex, setCharIndex] = useState(0)

  useEffect(() => {
    const target = lines[currentLine]
    if (charIndex < target.length) {
      const t = setTimeout(() => {
        setDisplayed(target.slice(0, charIndex + 1))
        setCharIndex(c => c + 1)
      }, 45)
      return () => clearTimeout(t)
    } else {
      const t = setTimeout(() => {
        setCurrentLine(l => (l + 1) % lines.length)
        setDisplayed('')
        setCharIndex(0)
      }, 1800)
      return () => clearTimeout(t)
    }
  }, [charIndex, currentLine, lines])

  return (
    <span className={className}>
      {displayed}
      <span className="blink text-[#00FF87]">▋</span>
    </span>
  )
}

function CounterStat({ target, suffix = '', prefix = '' }: { target: number | string, suffix?: string, prefix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const observed = useRef(false)
  const numericTarget = typeof target === 'number' ? target : 0
  const isString = typeof target === 'string'

  useEffect(() => {
    if (isString) return
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !observed.current) {
        observed.current = true
        const start = performance.now()
        const duration = 2000
        const animate = (now: number) => {
          const elapsed = now - start
          const progress = Math.min(elapsed / duration, 1)
          const eased = 1 - Math.pow(1 - progress, 3)
          setCount(Math.floor(eased * numericTarget))
          if (progress < 1) requestAnimationFrame(animate)
          else setCount(numericTarget)
        }
        requestAnimationFrame(animate)
      }
    }, { threshold: 0.3 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [numericTarget, isString])

  if (isString) return <span>{target}</span>
  return <span ref={ref}>{prefix}{count}{suffix}</span>
}

function AccordionItem({ question, answer, index }: { question: string, answer: string, index: number }) {
  const [open, setOpen] = useState(false)
  const prefersReduced = useReducedMotion()

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      className="border-b border-[#1E3A5F]"
    >
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between py-6 text-left group"
        aria-expanded={open}
      >
        <div className="flex items-start gap-4">
          <span style={{ fontFamily: "'Space Mono', monospace" }} className="text-[10px] text-[#00C6FF] tracking-[0.2em] mt-1 shrink-0">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span style={{ fontFamily: "'Space Grotesk', sans-serif" }} className="text-[#F0F4FF] font-medium text-lg group-hover:text-[#00FF87] transition-colors duration-300">
            {question}
          </span>
        </div>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: prefersReduced ? 0 : 0.3 }}
          className="shrink-0 ml-4"
        >
          <HiChevronDown className="text-[#00FF87] w-5 h-5" />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1, transition: { duration: prefersReduced ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] } }}
            exit={{ height: 0, opacity: 0, transition: { duration: prefersReduced ? 0 : 0.3 } }}
            className="overflow-hidden"
          >
            <div className="pb-6 pl-10 pr-4 bg-[#0A1628] rounded-sm">
              <p style={{ fontFamily: "'Inter', sans-serif" }} className="text-[#94A3B8] leading-relaxed pt-4">
                {answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

// ─────────────────────────────────────────────
// NAVBAR
// ─────────────────────────────────────────────
function NavBar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [_activeLink, setActiveLink] = useState('')
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const navLinks = ['Services', 'Security', 'Work', 'Process', 'Contact']

  const scrollTo = (id: string) => {
    const el = document.getElementById(id.toLowerCase())
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
      setMobileOpen(false)
    }
  }

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: prefersReduced ? 0 : 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'backdrop-blur-md bg-[#050A0F]/85 border-b border-[#1E3A5F]' : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1300px] mx-auto px-6 flex items-center justify-between h-20">
          {/* Logo */}
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex flex-col items-start">
            <div className="flex items-center gap-1">
              <span style={{ fontFamily: "'Space Grotesk', sans-serif" }} className="text-xl font-bold text-[#F0F4FF] tracking-tight">
                XYBERNETIC
              </span>
              <span className="text-[#00FF87] text-lg ml-0.5">◈</span>
            </div>
            <span style={{ fontFamily: "'Space Mono', monospace" }} className="text-[9px] text-[#475569] tracking-[0.25em]">
              SOLUTIONS LLC
            </span>
          </button>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              <button
                key={link}
                onClick={() => { scrollTo(link); setActiveLink(link) }}
                className="relative text-[14px] text-[#94A3B8] hover:text-[#00FF87] transition-colors duration-300 group py-1"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {link}
                <motion.span
                  className="absolute bottom-0 left-0 h-px bg-[#00FF87] origin-left"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.25 }}
                  style={{ width: '100%' }}
                />
              </button>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center">
            <button
              onClick={() => scrollTo('contact')}
              className="px-5 py-2.5 border border-[#00FF87] text-[#00FF87] text-sm font-medium hover:bg-[#00FF87] hover:text-[#050A0F] transition-all duration-300"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Get Free Audit <span className="blink">▋</span>
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-[#F0F4FF] hover:text-[#00FF87] transition-colors"
            onClick={() => setMobileOpen(o => !o)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <HiXMark className="w-7 h-7" /> : <HiBars3 className="w-7 h-7" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0, transition: { duration: prefersReduced ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] } }}
            exit={{ opacity: 0, y: -20, transition: { duration: prefersReduced ? 0 : 0.3 } }}
            className="fixed inset-0 z-40 bg-[#050A0F]/97 backdrop-blur-xl flex flex-col items-center justify-center gap-8"
          >
            {navLinks.map((link, i) => (
              <motion.button
                key={link}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0, transition: { delay: i * 0.07, duration: prefersReduced ? 0 : 0.4 } }}
                onClick={() => scrollTo(link)}
                className="text-3xl font-semibold text-[#F0F4FF] hover:text-[#00FF87] transition-colors"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {link}
              </motion.button>
            ))}
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.4, duration: prefersReduced ? 0 : 0.4 } }}
              onClick={() => scrollTo('contact')}
              className="mt-4 px-8 py-3 border border-[#00FF87] text-[#00FF87] text-lg hover:bg-[#00FF87] hover:text-[#050A0F] transition-all duration-300"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Get Free Audit
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

// ─────────────────────────────────────────────
// HERO SECTION
// ─────────────────────────────────────────────
function HeroSection() {
  const prefersReduced = useReducedMotion()
  const heroRef = useRef<HTMLDivElement>(null)
  const svgLinesRef = useRef<SVGLineElement[]>([])

  useEffect(() => {
    if (prefersReduced || svgLinesRef.current.length === 0) return
    const lines = svgLinesRef.current.filter(Boolean)

    lines.forEach(line => {
      const length = 800
      gsap.set(line, {
        strokeDasharray: length,
        strokeDashoffset: length,
        opacity: 0,
      })
    })

    gsap.to(lines, {
      strokeDashoffset: 0,
      opacity: 0.12,
      duration: 2.5,
      stagger: 0.25,
      ease: 'power2.out',
      delay: 0.6,
    })

    // Subtle pulsing glow on lines after reveal
    gsap.to(lines, {
      opacity: 0.06,
      duration: 2,
      stagger: 0.2,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
      delay: 3,
    })
  }, [prefersReduced])

  const addLineRef = useCallback((el: SVGLineElement | null) => {
    if (el && !svgLinesRef.current.includes(el)) {
      svgLinesRef.current.push(el)
    }
  }, [])

  const heroLines = [
    { x1: '0', y1: '20%', x2: '55%', y2: '45%' },
    { x1: '0', y1: '55%', x2: '55%', y2: '48%' },
    { x1: '0', y1: '80%', x2: '55%', y2: '52%' },
    { x1: '20%', y1: '0', x2: '55%', y2: '45%' },
    { x1: '35%', y1: '0', x2: '55%', y2: '48%' },
    { x1: '10%', y1: '100%', x2: '55%', y2: '52%' },
    { x1: '100%', y1: '10%', x2: '55%', y2: '45%' },
    { x1: '100%', y1: '85%', x2: '55%', y2: '52%' },
  ]

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen flex items-center bg-[#050A0F] overflow-hidden"
    >
      {/* Radial gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 80% 60% at 60% 40%, #00C6FF08 0%, transparent 70%)' }}
      />

      {/* Circuit SVG background */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
        <defs>
          <pattern id="circuit" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
            <path d="M0 40 H30 M50 40 H80 M40 0 V30 M40 50 V80" stroke="#00FF87" strokeWidth="0.4" fill="none" opacity="0.035"/>
            <circle cx="40" cy="40" r="2.5" fill="none" stroke="#00FF87" strokeWidth="0.4" opacity="0.035"/>
            <circle cx="0" cy="40" r="1.5" fill="#00FF87" opacity="0.025"/>
            <circle cx="80" cy="40" r="1.5" fill="#00FF87" opacity="0.025"/>
            <circle cx="40" cy="0" r="1.5" fill="#00FF87" opacity="0.025"/>
            <circle cx="40" cy="80" r="1.5" fill="#00FF87" opacity="0.025"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#circuit)" />

        {/* GSAP animated pathway lines */}
        {heroLines.map((line, i) => (
          <line
            key={i}
            ref={addLineRef}
            x1={line.x1} y1={line.y1}
            x2={line.x2} y2={line.y2}
            stroke="#00FF87"
            strokeWidth="1"
            opacity="0"
          />
        ))}

        {/* Central shield icon */}
        <g transform="translate(calc(55% - 20px), calc(48% - 24px))" opacity="0.08">
          <path d="M 55% 48% m-20,-24 l 20,-8 l 20,8 l 0,20 q 0,16 -20,24 q -20,-8 -20,-24 z" fill="#00FF87"/>
        </g>
      </svg>

      <div className="max-w-[1300px] mx-auto px-6 py-40 grid md:grid-cols-[60%_40%] gap-16 items-center w-full">
        {/* Left Content */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={fadeUp}>
            <span style={{ fontFamily: "'Space Mono', monospace" }} className="text-[10px] text-[#00C6FF] tracking-[0.25em] uppercase">
              // SECURITY-FIRST DIGITAL ENGINEERING
            </span>
          </motion.div>

          <div className="mt-6 space-y-1">
            <motion.h1
              variants={fadeUp}
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: 'clamp(48px, 7vw, 88px)',
                fontWeight: 700,
                letterSpacing: '-0.03em',
                lineHeight: 1.05,
                color: '#F0F4FF'
              }}
            >
              We Build Next-Gen
            </motion.h1>
            <motion.h1
              variants={fadeUp}
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: 'clamp(48px, 7vw, 88px)',
                fontWeight: 700,
                letterSpacing: '-0.03em',
                lineHeight: 1.05,
                color: '#F0F4FF'
              }}
            >
              Web Architecture.
            </motion.h1>
            <motion.h2
              variants={fadeUp}
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: 'clamp(20px, 2.5vw, 32px)',
                fontWeight: 500,
                letterSpacing: '-0.01em',
                color: '#00FF87',
                fontStyle: 'italic'
              }}
            >
              Zero Vulnerability. Extreme Speed.
            </motion.h2>
          </div>

          <motion.p
            variants={fadeUp}
            className="mt-8 text-[#94A3B8] text-[17px] leading-[1.85]"
            style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300, maxWidth: '560px' }}
          >
            We engineer digital products for UK and US businesses that perform under adversarial conditions — hardened against OWASP Top 10 threats, built for 2026 Google Core Web Vitals, and backed by US LLC accountability.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-10 flex flex-wrap gap-4">
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 bg-[#00FF87] text-[#050A0F] font-bold text-[15px] hover:scale-[1.03] transition-all duration-300 neon-pulse"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Start Your Project
            </button>
            <button
              onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 border border-[#00C6FF] text-[#00C6FF] text-[15px] hover:bg-[#00C6FF15] transition-all duration-300"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              View Our Work
            </button>
          </motion.div>

          {/* Terminal typewriter */}
          <motion.div
            variants={fadeUp}
            className="mt-10 p-4 bg-[#0A1628] border border-[#1E3A5F] inline-block"
          >
            <TypewriterText
              lines={heroTerminalLines}
              className="text-[13px] text-[#00FF87]"
            />
          </motion.div>
        </motion.div>

        {/* Right — Stat Cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-5"
        >
          {[
            { num: 142, suffix: '+', label: 'Projects Deployed' },
            { num: 98, suffix: '%', label: 'Client Retention Rate' },
            { num: 85, prefix: '$', suffix: 'K', label: 'Avg. Value Added for Clients' },
            { num: 'Zero', suffix: '', label: 'Critical Vulnerabilities Shipped' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              style={{ marginLeft: i % 2 !== 0 ? '24px' : '0' }}
              className="bg-[#0A1628] border border-[#1E3A5F] border-l-2 border-l-[#00FF87] p-6 transition-all duration-300 hover:border-[#00FF8740] hover:bg-[#0F1E36]"
            >
              <div
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                className="text-4xl font-bold text-[#F0F4FF]"
              >
                {typeof stat.num === 'number' ? (
                  <CounterStat target={stat.num} suffix={stat.suffix} prefix={stat.prefix} />
                ) : (
                  <span className="text-[#00FF87]">{stat.num}</span>
                )}
              </div>
              <div
                style={{ fontFamily: "'Inter', sans-serif" }}
                className="text-[#94A3B8] text-sm mt-1 font-light"
              >
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span style={{ fontFamily: "'Space Mono', monospace" }} className="text-[10px] text-[#475569] tracking-[0.3em]">SCROLL</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <HiChevronDown className="text-[#00FF87] w-5 h-5" />
        </motion.div>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────
// TRUST STRIP (GSAP Marquee)
// ─────────────────────────────────────────────
function TrustStrip() {
  const trackRef = useRef<HTMLDivElement>(null)
  const prefersReduced = useReducedMotion()

  const items = [
    { text: 'US LLC VERIFIED', highlight: false },
    { text: '◈', highlight: true },
    { text: 'GDPR COMPLIANT BUILDS', highlight: true },
    { text: '◈', highlight: true },
    { text: 'OWASP TOP 10 HARDENED', highlight: true },
    { text: '◈', highlight: false },
    { text: 'PENETRATION TESTED', highlight: false },
    { text: '◈', highlight: false },
    { text: 'ISO 27001 MINDSET', highlight: false },
    { text: '◈', highlight: false },
    { text: 'CLOUDFLARE WAF MANAGED', highlight: false },
    { text: '◈', highlight: false },
    { text: 'PCI-DSS COMPLIANT CHECKOUTS', highlight: false },
    { text: '◈', highlight: false },
    { text: 'NEXT.JS EDGE PERFORMANCE', highlight: false },
    { text: '◈', highlight: false },
    { text: 'UK & USA CLIENT READY', highlight: false },
    { text: '◈', highlight: true },
  ]

  useEffect(() => {
    const track = trackRef.current
    if (!track || prefersReduced) return

    // Wait for layout to settle
    const timer = setTimeout(() => {
      const totalWidth = track.scrollWidth / 3
      gsap.fromTo(track,
        { x: 0 },
        {
          x: -totalWidth,
          duration: 40,
          ease: 'none',
          repeat: -1,
          modifiers: {
            x: gsap.utils.unitize(x => parseFloat(x) % totalWidth)
          }
        }
      )
    }, 100)

    return () => {
      clearTimeout(timer)
      gsap.killTweensOf(track)
    }
  }, [prefersReduced])

  const renderItems = () => items.map((item, i) => (
    <span
      key={i}
      style={{ fontFamily: "'Space Mono', monospace" }}
      className={`text-[10px] tracking-[0.2em] mx-6 ${item.highlight ? 'text-[#00FF87]' : 'text-[#475569]'}`}
    >
      {item.text}
    </span>
  ))

  return (
    <div className="w-full bg-[#0A1628] py-5 border-y border-[#1E3A5F] overflow-hidden">
      <div ref={trackRef} className="inline-flex whitespace-nowrap">
        {renderItems()}
        {renderItems()}
        {renderItems()}
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────
// SERVICES SECTION
// ─────────────────────────────────────────────
function ServicesSection() {
  return (
    <section id="services" className="bg-[#050A0F] py-36">
      <div className="max-w-[1300px] mx-auto px-6">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <span style={{ fontFamily: "'Space Mono', monospace" }} className="text-[10px] text-[#00C6FF] tracking-[0.25em] uppercase">
            // WHAT WE BUILD
          </span>
        </motion.div>

        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 'clamp(32px, 4.5vw, 58px)',
            fontWeight: 600,
            letterSpacing: '-0.02em',
            color: '#F0F4FF'
          }}
          className="mt-4"
        >
          Every Service, Engineered Secure.
        </motion.h2>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="mt-4 text-[#94A3B8] text-[17px]"
          style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
        >
          We don't separate development from security. They ship together.
        </motion.p>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="mt-16 grid md:grid-cols-3 gap-6"
        >
          {services.map((svc, i) => {
            const Icon = svc.icon
            return (
              <motion.div
                key={i}
                variants={fadeUp}
                className="group relative bg-[#0A1628] border border-[#1E3A5F] p-8 transition-all duration-300 hover:border-[#00FF8740] hover:bg-[#0F1E36] cursor-default overflow-hidden"
                style={{ boxShadow: 'none' }}
                whileHover={{ boxShadow: '0 0 30px #00FF8712' }}
              >
                {/* Top accent bar */}
                <div className="absolute top-0 left-0 h-[2px] bg-[#00FF87] transition-all duration-500 w-10 group-hover:w-full" />

                <Icon className="w-8 h-8 text-[#00FF87] mb-6" />

                <h3
                  style={{ fontFamily: "'Space Grotesk', sans-serif", letterSpacing: '0.15em', fontSize: '13px', fontWeight: 600 }}
                  className="text-[#00FF87] uppercase mb-3"
                >
                  {svc.title}
                </h3>

                <div
                  style={{ fontFamily: "'Space Mono', monospace" }}
                  className="inline-block text-[10px] text-[#475569] tracking-[0.12em] bg-[#050A0F] px-3 py-1.5 mb-5 border border-[#1E3A5F]"
                >
                  {svc.tag}
                </div>

                <p style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300, lineHeight: '1.85', fontSize: '14px' }} className="text-[#94A3B8] mb-6">
                  {svc.description}
                </p>

                <ul className="space-y-2">
                  {svc.controls.map((ctrl, j) => (
                    <li key={j} className="flex items-start gap-2">
                      <span className="text-[#00FF87] mt-0.5 shrink-0">✓</span>
                      <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px' }} className="text-[#94A3B8]">
                        {ctrl}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────
// PROCESS SECTION
// ─────────────────────────────────────────────
function ProcessSection() {
  return (
    <section id="process" className="bg-[#0A1628] py-36">
      <div className="max-w-[1300px] mx-auto px-6">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}>
          <span style={{ fontFamily: "'Space Mono', monospace" }} className="text-[10px] text-[#00C6FF] tracking-[0.25em] uppercase">
            // HOW IT WORKS
          </span>
        </motion.div>

        <motion.h2
          variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}
          style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 'clamp(32px, 4.5vw, 58px)', fontWeight: 600, letterSpacing: '-0.02em', color: '#F0F4FF' }}
          className="mt-4"
        >
          From Discovery to Deployment —<br className="hidden md:block" /> In Six Phases
        </motion.h2>

        {/* Desktop timeline */}
        <div className="mt-20 hidden md:block">
          <div className="relative">
            {/* Connecting line */}
            <div className="absolute top-8 left-8 right-8 h-px bg-[#00FF8730]" />

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              className="grid grid-cols-6 gap-4 relative"
            >
              {processSteps.map((step, i) => (
                <motion.div key={i} variants={fadeUp} className="flex flex-col items-center text-center">
                  <div
                    className={`hexagon w-16 h-16 flex items-center justify-center mb-5 ${
                      step.active ? 'neon-pulse' : ''
                    }`}
                    style={{ background: step.active ? '#00FF87' : '#00FF8740' }}
                  >
                    <span
                      style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: '13px' }}
                      className={step.active ? 'text-[#050A0F]' : 'text-[#00FF87]'}
                    >
                      {step.num}
                    </span>
                  </div>
                  <h4
                    style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '11px', fontWeight: 600, letterSpacing: '0.12em' }}
                    className={`uppercase mb-2 ${step.active ? 'text-[#00FF87]' : 'text-[#F0F4FF]'}`}
                  >
                    {step.title}
                  </h4>
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '12px', fontWeight: 300 }} className="text-[#94A3B8] leading-relaxed">
                    {step.desc}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Mobile vertical timeline */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="mt-16 md:hidden flex flex-col gap-8"
        >
          {processSteps.map((step, i) => (
            <motion.div key={i} variants={fadeUp} className="flex gap-5 items-start">
              <div
                className={`hexagon w-14 h-14 shrink-0 flex items-center justify-center ${step.active ? 'neon-pulse' : ''}`}
                style={{ background: step.active ? '#00FF87' : '#00FF8740' }}
              >
                <span
                  style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: '12px' }}
                  className={step.active ? 'text-[#050A0F]' : 'text-[#00FF87]'}
                >
                  {step.num}
                </span>
              </div>
              <div>
                <h4
                  style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '12px', fontWeight: 600, letterSpacing: '0.12em' }}
                  className={`uppercase mb-1.5 ${step.active ? 'text-[#00FF87]' : 'text-[#F0F4FF]'}`}
                >
                  {step.title}
                </h4>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '14px', fontWeight: 300 }} className="text-[#94A3B8] leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────
// PORTFOLIO SECTION
// ─────────────────────────────────────────────
function PortfolioSection() {
  return (
    <section id="work" className="bg-[#050A0F] py-36">
      <div className="max-w-[1300px] mx-auto px-6">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}>
          <span style={{ fontFamily: "'Space Mono', monospace" }} className="text-[10px] text-[#00C6FF] tracking-[0.25em] uppercase">
            // OUR WORK
          </span>
        </motion.div>

        <motion.h2
          variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}
          style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 'clamp(32px, 4.5vw, 58px)', fontWeight: 600, letterSpacing: '-0.02em', color: '#F0F4FF' }}
          className="mt-4"
        >
          Built to Last. Hardened to Protect.
        </motion.h2>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="mt-16 grid md:grid-cols-3 gap-6"
        >
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              variants={scaleIn}
              className={`group relative overflow-hidden border border-[#1E3A5F] transition-all duration-300 hover:border-[#00FF8740] cursor-pointer ${project.span}`}
              style={{ minHeight: i === 0 ? '420px' : i < 3 ? '300px' : '280px' }}
            >
              {/* Grain background */}
              <div className="absolute inset-0 grain-bg opacity-100" />

              {/* Circuit overlay */}
              <svg className="absolute inset-0 w-full h-full opacity-5" aria-hidden="true">
                <defs>
                  <pattern id={`proj-circuit-${i}`} x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
                    <path d="M0 30 H20 M40 30 H60 M30 0 V20 M30 40 V60" stroke="#00FF87" strokeWidth="0.5" fill="none"/>
                    <circle cx="30" cy="30" r="2" fill="none" stroke="#00FF87" strokeWidth="0.5"/>
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill={`url(#proj-circuit-${i})`}/>
              </svg>

              {/* Security badge */}
              <div className="absolute top-4 right-4 z-10">
                <span
                  style={{ fontFamily: "'Space Mono', monospace", fontSize: '9px', letterSpacing: '0.12em' }}
                  className="border border-[#00FF87] text-[#00FF87] px-2.5 py-1.5 bg-[#050A0F]/80"
                >
                  PENETRATION TESTED
                </span>
              </div>

              {/* Step number */}
              <div className="absolute top-4 left-4 z-10">
                <span
                  style={{ fontFamily: "'Space Mono', monospace", fontSize: '11px' }}
                  className="text-[#475569]"
                >
                  {String(project.id).padStart(2, '0')}
                </span>
              </div>

              {/* Hover overlay */}
              <motion.div
                className="absolute inset-0 bg-[#050A0F]/92 flex flex-col justify-end p-8 z-20"
                initial={{ y: '100%' }}
                whileHover={{ y: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <h3
                  style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: '22px', letterSpacing: '-0.01em' }}
                  className="text-[#F0F4FF] mb-2"
                >
                  {project.title}
                </h3>
                <p style={{ fontFamily: "'Space Mono', monospace", fontSize: '10px' }} className="text-[#00C6FF] mb-3 tracking-[0.15em]">
                  {project.location}
                </p>
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="border border-[#00FF87] bg-[#00FF8720] text-[#00FF87] px-3 py-1 text-[10px] tracking-[0.1em]" style={{ fontFamily: "'Space Mono', monospace" }}>
                    {project.type}
                  </span>
                </div>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', fontWeight: 300 }} className="text-[#94A3B8] mt-3">
                  {project.stat}
                </p>
                <div className="mt-4 flex items-center gap-2 text-[#00FF87]">
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '14px' }}>View case study</span>
                  <HiChevronRight className="w-4 h-4" />
                </div>
              </motion.div>

              {/* Default state content */}
              <div className="relative z-10 p-8 h-full flex flex-col justify-end">
                <div className="mt-auto">
                  <h3
                    style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: '18px' }}
                    className="text-[#F0F4FF] mb-1"
                  >
                    {project.title}
                  </h3>
                  <p style={{ fontFamily: "'Space Mono', monospace", fontSize: '10px' }} className="text-[#475569] tracking-[0.15em]">
                    {project.location} · {project.type}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────
// TESTIMONIALS SECTION
// ─────────────────────────────────────────────
function TestimonialsSection() {
  return (
    <section className="bg-[#0A1628] py-36">
      <div className="max-w-[1300px] mx-auto px-6">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}>
          <span style={{ fontFamily: "'Space Mono', monospace" }} className="text-[10px] text-[#00C6FF] tracking-[0.25em] uppercase">
            // CLIENT STORIES
          </span>
        </motion.div>

        <motion.h2
          variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}
          style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 'clamp(32px, 4.5vw, 58px)', fontWeight: 600, letterSpacing: '-0.02em', color: '#F0F4FF' }}
          className="mt-4"
        >
          What Our Clients Say
        </motion.h2>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="mt-16 grid md:grid-cols-3 gap-8"
        >
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="bg-[#050A0F] border-l-2 border-[#00FF87] pl-6 pr-6 py-8 relative transition-all duration-300 hover:bg-[#0F1E36]"
            >
              {/* Giant quote mark */}
              <div
                className="absolute top-4 right-6 text-8xl font-bold text-[#00FF87] leading-none select-none pointer-events-none"
                style={{ opacity: 0.08, fontFamily: "'Space Grotesk', sans-serif" }}
                aria-hidden="true"
              >
                "
              </div>

              <p style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300, lineHeight: 1.85, fontSize: '15px' }} className="text-[#94A3B8] relative z-10 mb-6">
                "{t.quote}"
              </p>

              <div className="relative z-10">
                <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600 }} className="text-[#F0F4FF] text-sm">
                  {t.name}
                </p>
                <p style={{ fontFamily: "'Space Mono', monospace", fontSize: '10px' }} className="text-[#475569] tracking-[0.12em] mt-1">
                  {t.role}, {t.company} — {t.city}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────
// WHY XYBERNETIC SPLIT SECTION
// ─────────────────────────────────────────────
function WhySection() {
  const [visibleLines, setVisibleLines] = useState(0)
  const sectionRef = useRef<HTMLDivElement>(null)
  const observed = useRef(false)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !observed.current) {
        observed.current = true
        let line = 0
        const interval = setInterval(() => {
          line++
          setVisibleLines(line)
          if (line >= terminalLines.length) clearInterval(interval)
        }, 300)
      }
    }, { threshold: 0.2 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="security" className="bg-[#050A0F] py-36" ref={sectionRef}>
      <div className="max-w-[1300px] mx-auto px-6">
        <div className="grid md:grid-cols-[55%_45%] gap-16 items-center">
          {/* Left */}
          <motion.div variants={slideLeft} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}>
            <span style={{ fontFamily: "'Space Mono', monospace" }} className="text-[10px] text-[#00C6FF] tracking-[0.25em] uppercase">
              // THE XYBERNETIC EDGE
            </span>

            <h2
              style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 'clamp(32px, 4.5vw, 58px)', fontWeight: 600, letterSpacing: '-0.02em', color: '#F0F4FF' }}
              className="mt-4"
            >
              We Don't Just Build Websites. We Harden Them.
            </h2>

            <p style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300, lineHeight: 1.85 }} className="text-[#94A3B8] mt-6 text-[16px]">
              Every engagement begins with a threat model. Every deployment ends with a penetration test. Security is not a feature we add at the end — it is the architectural foundation we build upon.
            </p>

            <ul className="mt-10 space-y-5">
              {[
                'US LLC Registered — Full legal accountability for UK & US clients',
                'GDPR-Compliant Architecture — Built-in, not bolted-on',
                'OWASP Top 10 Mitigation — Standard on every project',
                'Fixed-Price Contracts — Zero scope creep surprises',
                'Penetration Testing — Included on all e-commerce builds',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-[#00FF87] shrink-0 mt-0.5 text-lg">✓</span>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '15px' }} className="text-[#94A3B8]">{item}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={() => document.getElementById('process')?.scrollIntoView({ behavior: 'smooth' })}
              className="mt-10 flex items-center gap-2 text-[#00C6FF] hover:text-[#00FF87] transition-colors duration-300"
              style={{ fontFamily: "'Inter', sans-serif", fontSize: '15px' }}
            >
              View Our Full Process <HiChevronRight className="w-4 h-4" />
            </button>
          </motion.div>

          {/* Right — Terminal */}
          <motion.div variants={slideRight} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}>
            <div className="bg-[#0A1628] border border-[#1E3A5F] p-8 overflow-hidden">
              {/* Terminal header */}
              <div className="flex items-center gap-2 mb-6 pb-4 border-b border-[#1E3A5F]">
                <div className="w-3 h-3 rounded-full bg-[#FF4D6D]" />
                <div className="w-3 h-3 rounded-full bg-[#FFB800]" />
                <div className="w-3 h-3 rounded-full bg-[#00FF87]" />
                <span style={{ fontFamily: "'Space Mono', monospace", fontSize: '10px' }} className="text-[#475569] ml-3 tracking-[0.15em]">
                  xybernetic-audit v2.4.1
                </span>
              </div>

              <div className="space-y-1.5 min-h-[280px]">
                {terminalLines.map((line, i) => (
                  <div
                    key={i}
                    style={{
                      opacity: i < visibleLines ? 1 : 0,
                      transition: 'opacity 0.3s ease',
                      fontFamily: "'Space Mono', monospace",
                      fontSize: '12px',
                      color: line.color,
                      lineHeight: '1.6',
                    }}
                  >
                    {line.text || '\u00A0'}
                  </div>
                ))}
                {visibleLines > 0 && visibleLines < terminalLines.length && (
                  <span className="blink text-[#00FF87]" style={{ fontFamily: "'Space Mono', monospace", fontSize: '12px' }}>▋</span>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────
// PRICING SECTION
// ─────────────────────────────────────────────
function PricingSection() {
  return (
    <section className="bg-[#0A1628] py-36">
      <div className="max-w-[1300px] mx-auto px-6">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}>
          <span style={{ fontFamily: "'Space Mono', monospace" }} className="text-[10px] text-[#00C6FF] tracking-[0.25em] uppercase">
            // INVESTMENT
          </span>
        </motion.div>

        <motion.h2
          variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}
          style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 'clamp(32px, 4.5vw, 58px)', fontWeight: 600, letterSpacing: '-0.02em', color: '#F0F4FF' }}
          className="mt-4"
        >
          Transparent Pricing. No Surprises.
        </motion.h2>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="mt-16 grid md:grid-cols-3 gap-6 items-start"
        >
          {pricingPlans.map((plan, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className={`relative bg-[#050A0F] border p-8 transition-all duration-300 ${
                plan.featured
                  ? 'border-[#00FF87] neon-pulse'
                  : 'border-[#1E3A5F] hover:border-[#00FF8740]'
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span
                    style={{ fontFamily: "'Space Mono', monospace", fontSize: '9px', letterSpacing: '0.15em' }}
                    className="bg-[#00FF87] text-[#050A0F] px-4 py-1.5 font-bold"
                  >
                    {plan.badge}
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3
                  style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, letterSpacing: '0.08em', fontSize: '13px' }}
                  className={`uppercase mb-1 ${plan.featured ? 'text-[#00FF87]' : 'text-[#F0F4FF]'}`}
                >
                  {plan.name}
                </h3>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px' }} className="text-[#475569] mb-4">
                  {plan.sub}
                </p>
                <div
                  style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: '28px', letterSpacing: '-0.02em' }}
                  className="text-[#F0F4FF] mb-1"
                >
                  {plan.price}
                </div>
                <span
                  style={{ fontFamily: "'Space Mono', monospace", fontSize: '9px', letterSpacing: '0.2em' }}
                  className="text-[#475569]"
                >
                  {plan.tag}
                </span>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feat, j) => (
                  <li key={j} className="flex items-start gap-2.5">
                    <HiCheckCircle className={`w-4 h-4 shrink-0 mt-0.5 ${plan.featured ? 'text-[#00FF87]' : 'text-[#00FF87]'}`} />
                    <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '14px', fontWeight: 300 }} className="text-[#94A3B8]">
                      {feat}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className={`w-full py-3.5 text-[14px] font-semibold transition-all duration-300 ${
                  plan.featured
                    ? 'bg-[#00FF87] text-[#050A0F] hover:scale-[1.02]'
                    : 'border border-[#1E3A5F] text-[#94A3B8] hover:border-[#00FF87] hover:text-[#00FF87]'
                }`}
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {plan.cta}
              </button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────
// FAQ SECTION
// ─────────────────────────────────────────────
function FAQSection() {
  return (
    <section className="bg-[#050A0F] py-36">
      <div className="max-w-[1300px] mx-auto px-6">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}>
          <span style={{ fontFamily: "'Space Mono', monospace" }} className="text-[10px] text-[#00C6FF] tracking-[0.25em] uppercase">
            // COMMON QUESTIONS
          </span>
        </motion.div>

        <motion.h2
          variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}
          style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 'clamp(32px, 4.5vw, 58px)', fontWeight: 600, letterSpacing: '-0.02em', color: '#F0F4FF' }}
          className="mt-4"
        >
          Everything You Need to Know
        </motion.h2>

        <div className="mt-16 max-w-3xl mx-auto">
          {faqs.map((faq, i) => (
            <AccordionItem key={i} question={faq.q} answer={faq.a} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────
// CONTACT SECTION
// ─────────────────────────────────────────────
function ContactSection() {
  const [countryCode, setCountryCode] = useState('+44')
  const [formState, setFormState] = useState({
    name: '', email: '', phone: '', website: '', service: '', message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const inputClass = "w-full bg-[#050A0F] border border-[#1E3A5F] text-[#F0F4FF] px-4 py-3.5 text-sm focus:outline-none focus:border-[#00FF87] transition-colors duration-300 placeholder-[#475569]"

  return (
    <section id="contact" className="bg-[#0A1628] py-36">
      <div className="max-w-[1300px] mx-auto px-6">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="max-w-4xl mx-auto"
        >
          <motion.div variants={fadeUp}>
            <span style={{ fontFamily: "'Space Mono', monospace" }} className="text-[10px] text-[#00C6FF] tracking-[0.25em] uppercase">
              // LET'S BUILD TOGETHER
            </span>
          </motion.div>

          <motion.h2
            variants={fadeUp}
            style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 'clamp(32px, 4.5vw, 58px)', fontWeight: 600, letterSpacing: '-0.02em', color: '#F0F4FF' }}
            className="mt-4"
          >
            Ready to Build Something Secure?
          </motion.h2>

          <motion.p
            variants={fadeUp}
            style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300, lineHeight: 1.85 }}
            className="text-[#94A3B8] mt-4 text-[16px]"
          >
            Book a free 30-minute security & discovery call. We'll audit your current digital footprint, identify vulnerabilities, and outline exactly what we'd build — at no cost and zero commitment.
          </motion.p>

          {submitted ? (
            <motion.div
              variants={scaleIn}
              initial="hidden"
              animate="visible"
              className="mt-12 p-12 bg-[#050A0F] border border-[#00FF87] text-center"
            >
              <div className="text-5xl mb-4">✓</div>
              <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: '24px' }} className="text-[#00FF87] mb-2">
                Message Received
              </h3>
              <p style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }} className="text-[#94A3B8]">
                We'll be in touch within 24 hours. Check your inbox for confirmation.
              </p>
            </motion.div>
          ) : (
            <motion.form
              variants={fadeUp}
              onSubmit={handleSubmit}
              className="mt-12 space-y-5"
            >
              <div className="grid md:grid-cols-2 gap-5">
                <input
                  type="text"
                  placeholder="Full Name"
                  required
                  className={inputClass}
                  style={{ fontFamily: "'Space Mono', monospace", fontSize: '13px' }}
                  value={formState.name}
                  onChange={e => setFormState(s => ({ ...s, name: e.target.value }))}
                />
                <input
                  type="email"
                  placeholder="Business Email"
                  required
                  className={inputClass}
                  style={{ fontFamily: "'Space Mono', monospace", fontSize: '13px' }}
                  value={formState.email}
                  onChange={e => setFormState(s => ({ ...s, email: e.target.value }))}
                />
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                <div className="flex">
                  <select
                    value={countryCode}
                    onChange={e => setCountryCode(e.target.value)}
                    className="bg-[#050A0F] border border-[#1E3A5F] border-r-0 text-[#94A3B8] px-3 py-3.5 text-sm focus:outline-none focus:border-[#00FF87] transition-colors"
                    style={{ fontFamily: "'Space Mono', monospace", fontSize: '12px' }}
                  >
                    <option value="+44">🇬🇧 +44</option>
                    <option value="+1">🇺🇸 +1</option>
                  </select>
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    className={`${inputClass} flex-1`}
                    style={{ fontFamily: "'Space Mono', monospace", fontSize: '13px' }}
                    value={formState.phone}
                    onChange={e => setFormState(s => ({ ...s, phone: e.target.value }))}
                  />
                </div>
                <input
                  type="url"
                  placeholder="Company Website URL"
                  className={inputClass}
                  style={{ fontFamily: "'Space Mono', monospace", fontSize: '13px' }}
                  value={formState.website}
                  onChange={e => setFormState(s => ({ ...s, website: e.target.value }))}
                />
              </div>

              <select
                required
                className={`${inputClass} appearance-none cursor-pointer`}
                style={{ fontFamily: "'Space Mono', monospace", fontSize: '13px' }}
                value={formState.service}
                onChange={e => setFormState(s => ({ ...s, service: e.target.value }))}
              >
                <option value="" disabled>Service Interest</option>
                <option value="nextjs">Next.js Web App</option>
                <option value="ecommerce">Secure E-Commerce</option>
                <option value="retainer">Security Retainer</option>
                <option value="pentest">Full Penetration Test</option>
                <option value="unsure">Not Sure Yet</option>
              </select>

              <textarea
                placeholder="Message / Project Details"
                required
                rows={6}
                className={`${inputClass} resize-none`}
                style={{ fontFamily: "'Space Mono', monospace", fontSize: '13px', minHeight: '140px' }}
                value={formState.message}
                onChange={e => setFormState(s => ({ ...s, message: e.target.value }))}
              />

              <button
                type="submit"
                className="w-full py-5 bg-[#00FF87] text-[#050A0F] font-bold text-[15px] hover:scale-[1.01] hover:shadow-[0_0_40px_#00FF8760] transition-all duration-300"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Book Free Security Audit
              </button>
            </motion.form>
          )}

          {/* Trust badges */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="mt-10 flex flex-wrap justify-center gap-4"
          >
            {[
              { icon: '🛡', label: 'US LLC Verified' },
              { icon: '✓', label: 'GDPR Architecture' },
              { icon: '🔒', label: 'Penetration Tested' },
              { icon: '⚡', label: '95+ Lighthouse' },
            ].map((badge, i) => (
              <div
                key={i}
                className="flex items-center gap-2 bg-[#050A0F] border border-[#1E3A5F] px-4 py-2"
              >
                <span className="text-sm">{badge.icon}</span>
                <span style={{ fontFamily: "'Space Mono', monospace", fontSize: '10px', letterSpacing: '0.15em' }} className="text-[#475569]">
                  {badge.label}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────
// FOOTER
// ─────────────────────────────────────────────
function Footer() {
  const footerLinks = {
    Services: ['Next.js Web Apps', 'Secure E-Commerce', 'Security Retainers', 'Penetration Testing', 'Free Security Audit'],
    Company: ['About Xybernetic', 'Our Process', 'Projects', 'Case Studies', 'Careers'],
  }

  return (
    <footer className="bg-[#030508] pt-24 pb-12 border-t-2 border-[#00FF87]">
      <div className="max-w-[1300px] mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-1 mb-1">
              <span style={{ fontFamily: "'Space Grotesk', sans-serif" }} className="text-xl font-bold text-[#F0F4FF]">
                XYBERNETIC
              </span>
              <span className="text-[#00FF87] text-lg">◈</span>
            </div>
            <span style={{ fontFamily: "'Space Mono', monospace" }} className="text-[9px] text-[#475569] tracking-[0.25em] block mb-4">
              SOLUTIONS LLC
            </span>
            <p style={{ fontFamily: "'Space Mono', monospace", fontSize: '10px', letterSpacing: '0.15em' }} className="text-[#475569] mb-6">
              // security-first. performance-obsessed.
            </p>

            <div className="flex gap-4 mb-6">
              {[
                { Icon: BiLogoGithub, label: 'GitHub' },
                { Icon: BiLogoLinkedin, label: 'LinkedIn' },
                { Icon: BiLogoTwitter, label: 'Twitter' },
                { Icon: BiLogoInstagram, label: 'Instagram' },
              ].map(({ Icon, label }) => (
                <button
                  key={label}
                  aria-label={label}
                  className="w-9 h-9 border border-[#1E3A5F] flex items-center justify-center text-[#475569] hover:text-[#00FF87] hover:border-[#00FF87] transition-all duration-300"
                >
                  <Icon className="w-4 h-4" />
                </button>
              ))}
            </div>

            <div className="flex gap-2">
              {['US LLC', 'GDPR', 'OWASP'].map(badge => (
                <span
                  key={badge}
                  style={{ fontFamily: "'Space Mono', monospace", fontSize: '8px', letterSpacing: '0.15em' }}
                  className="border border-[#1E3A5F] text-[#475569] px-2 py-1"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: '13px', letterSpacing: '0.1em' }} className="text-[#F0F4FF] uppercase mb-6">
              Services
            </h4>
            <ul className="space-y-3">
              {footerLinks.Services.map(link => (
                <li key={link}>
                  <button
                    onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                    style={{ fontFamily: "'Inter', sans-serif", fontSize: '14px', fontWeight: 300 }}
                    className="text-[#475569] hover:text-[#00FF87] transition-colors duration-300"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: '13px', letterSpacing: '0.1em' }} className="text-[#F0F4FF] uppercase mb-6">
              Company
            </h4>
            <ul className="space-y-3">
              {footerLinks.Company.map(link => (
                <li key={link}>
                  <button
                    style={{ fontFamily: "'Inter', sans-serif", fontSize: '14px', fontWeight: 300 }}
                    className="text-[#475569] hover:text-[#00FF87] transition-colors duration-300"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: '13px', letterSpacing: '0.1em' }} className="text-[#F0F4FF] uppercase mb-6">
              Contact
            </h4>
            <ul className="space-y-3">
              {[
                'hello@xybernetic.com',
                '+1 (XXX) XXX-XXXX (US)',
                '+44 XXXX XXXXXX (UK)',
                'Mon–Fri 9am–6pm EST',
              ].map((item, i) => (
                <li key={i}>
                  <span style={{ fontFamily: "'Space Mono', monospace", fontSize: '11px', letterSpacing: '0.05em' }} className="text-[#475569]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#1E3A5F] pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: '10px', letterSpacing: '0.1em' }} className="text-[#475569]">
            © 2026 Xybernetic Solutions LLC. All rights reserved.
          </span>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(link => (
              <button
                key={link}
                style={{ fontFamily: "'Inter', sans-serif", fontSize: '12px' }}
                className="text-[#475569] hover:text-[#00FF87] transition-colors duration-300"
              >
                {link}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

// ─────────────────────────────────────────────
// MAIN APP
// ─────────────────────────────────────────────
export default function App() {
  const prefersReduced = useReducedMotion()

  return (
    <AnimatePresence>
      <motion.div
        key="page"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: prefersReduced ? 0 : 0.6, ease: 'easeOut' }}
        className="min-h-screen"
      >
        <NavBar />
        <HeroSection />
        <TrustStrip />
        <ServicesSection />
        <ProcessSection />
        <PortfolioSection />
        <TestimonialsSection />
        <WhySection />
        <PricingSection />
        <FAQSection />
        <ContactSection />
        <Footer />
      </motion.div>
    </AnimatePresence>
  )
}
