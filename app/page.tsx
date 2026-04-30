"use client";

import {
  ArrowRight,
  Briefcase,
  Building2,
  BrainCircuit,
  CalendarClock,
  ChartNoAxesCombined,
  Cpu,
  Globe,
  LayoutDashboard,
  Quote,
  Rocket,
  Sparkles,
  Stethoscope,
  Timer,
  TrendingUp,
} from "lucide-react";
import {
  motion,
  useMotionValue,
  useSpring,
  type Variants,
} from "framer-motion";
import ContactForm from "./components/ContactForm";
import LeaChatDemo from "./components/LeaChatDemo";
import MagneticButton from "./components/MagneticButton";
import TiltGlassCard from "./components/TiltGlassCard";
import Image from "next/image";

const services = [
  {
    icon: BrainCircuit,
    title: "Architecture IA Decisionnelle",
    text: "Nous concevons des agents IA qui prennent en charge le tri clinique, la priorisation et l'orientation patient avec une precision chirurgicale.",
  },
  {
    icon: Sparkles,
    title: "Automatisation Patient 24/7",
    text: "Confirmation, relance et qualification des demandes en continu pour supprimer la surcharge administrative des equipes medicales.",
  },
  {
    icon: Globe,
    title: "Plateformes Sante Premium",
    text: "Des experiences digitales haut de gamme, fluides et RGPD conformes alignees sur vos exigences metier et securite.",
  },
];

const audiences = [
  {
    icon: Rocket,
    title: "Centres d'imagerie",
    text: "Standardisez les flux entrants, securisez les parcours et augmentez votre capacite sans augmenter la charge humaine.",
  },
  {
    icon: Briefcase,
    title: "Groupes de cliniques",
    text: "Pilotez plusieurs sites avec la meme excellence operationnelle, la meme qualite de service et la meme gouvernance des donnees.",
  },
  {
    icon: Building2,
    title: "Directions innovation",
    text: "Lancez des dispositifs IA ambitieux avec un cadre de conformite et une execution de niveau agence internationale.",
  },
];

const partnerLogos = [
  "MyMenu",
  "Space UP",
  "Prysm",
  "Genpharma",
  "Casio",
  "Kagami Trading",
];

const caseStudies = [
  { src: "/image website/case-study-1.png", title: "Conception de sites web modernes" },
  { src: "/image website/case-study-2.png", title: "Performance web & presence digitale" },
  { src: "/image website/case-study-3.png", title: "Support client multicanal" },
  { src: "/image website/case-study-4.png", title: "Branding & attraction de clients" },
  { src: "/image website/case-study-5.png", title: "Strategie de marketing digital" },
  { src: "/image website/growth.png", title: "Pilotage de croissance & analytics" },
];

export default function Home() {
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const glowX = useSpring(cursorX, { stiffness: 140, damping: 20 });
  const glowY = useSpring(cursorY, { stiffness: 140, damping: 20 });

  const updateGlow = (event: React.MouseEvent<HTMLDivElement>) => {
    cursorX.set(event.clientX - 180);
    cursorY.set(event.clientY - 180);
  };

  const sectionVariants: Variants = {
    hidden: { opacity: 0, y: 28 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1], staggerChildren: 0.12 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <div
      onMouseMove={updateGlow}
      className="relative min-h-screen overflow-x-hidden bg-[#000000] text-white"
    >
      <motion.div
        style={{ x: glowX, y: glowY }}
        className="pointer-events-none fixed left-0 top-0 z-[5] hidden h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(80,66,173,0.25)_0%,rgba(47,127,208,0.18)_35%,rgba(0,0,0,0)_70%)] blur-2xl md:block"
      />
      <motion.div
        style={{ x: glowX, y: glowY }}
        animate={{ rotate: 360 }}
        transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none fixed left-[150px] top-[150px] z-[6] hidden h-[58px] w-[58px] rounded-full border border-cyan-200/45 shadow-[0_0_24px_rgba(109,198,255,0.5)] md:block"
      />
      <div className="animated-mesh pointer-events-none absolute inset-0 opacity-70" />
      <div className="grain-overlay pointer-events-none absolute inset-0 opacity-40" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.05),rgba(0,0,0,0.78))]" />

      <header className="sticky top-0 z-20 border-b border-cyan-200/10 bg-black/65 backdrop-blur-xl">
        <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="rounded-xl bg-white/8 p-1.5 backdrop-blur-md">
            <Image
              src="/logo.agenceweb.png"
              alt="Logo Agence Web"
              width={165}
              height={48}
              className="h-10 w-auto object-contain opacity-95 mix-blend-screen sm:h-12"
              priority
            />
          </div>
          <div className="hidden items-center gap-7 text-sm text-white/75 md:flex">
            <a href="#services" className="transition hover:text-cyan-200">
              Services
            </a>
            <a href="#projets" className="transition hover:text-cyan-200">
              Projets
            </a>
            <a href="#lea" className="transition hover:text-cyan-200">
              Lea
            </a>
            <a href="#contact" className="transition hover:text-cyan-200">
              Contact
            </a>
          </div>
          <MagneticButton href="#contact" className="text-sm">
            Diagnostic Premium
          </MagneticButton>
        </nav>
      </header>

      <main className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-12 px-4 py-10 sm:px-6 lg:gap-20 lg:py-14">
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]"
        >
          <div className="space-y-6">
            <p className="inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-500/10 px-3 py-1 text-xs uppercase tracking-[0.25em] text-cyan-100">
              <Cpu className="h-3.5 w-3.5" /> Innovation radicale. Securite absolue.
            </p>
            <h1 className="font-display text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              L&apos;IA au service de l&apos;imagerie medicale
            </h1>
            <p className="max-w-2xl text-base text-white/75 sm:text-lg">
              L&apos;IA ne va pas remplacer votre metier, elle va lui redonner du sens. Nous
              transformons vos flux patients en une machine de precision, continue, elegante et
              totalement conforme.
            </p>
            <div className="flex flex-wrap gap-4">
              <MagneticButton href="#contact">Activer le mode Production Premium</MagneticButton>
              <a
                href="#services"
                className="premium-ghost-btn inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-6 py-3 font-medium text-white/85 backdrop-blur-xl transition hover:border-cyan-300/50 hover:text-cyan-100"
              >
                Voir notre expertise IA
              </a>
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="relative overflow-hidden rounded-3xl border border-cyan-200/20 bg-white/5 shadow-[0_0_0_1px_rgba(255,255,255,0.08),0_0_45px_rgba(88,189,255,0.15)] backdrop-blur-2xl"
          >
            <div className="absolute inset-0 bg-black/45" />
            <video className="h-[300px] w-full object-cover sm:h-[360px]" autoPlay muted loop playsInline preload="metadata">
              <source src="/hero-bg.mp4" type="video/mp4" />
              <source src="/hero-pluie-ia.mp4" type="video/mp4" />
              <source src="/image website/pluie ia.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-tr from-black/70 via-black/35 to-[#2a1256]/35" />
          </motion.div>
        </motion.section>

        <motion.section
          variants={sectionVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.12 }}
          className="space-y-6"
        >
          <motion.div variants={itemVariants} className="space-y-2">
            <p className="text-sm uppercase tracking-[0.2em] text-cyan-100/70">Partenaires</p>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              Leaders qui exigent le meilleur
            </h2>
          </motion.div>
          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {partnerLogos.map((logo) => (
              <motion.div
                key={logo}
                variants={itemVariants}
                className="rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-4 text-center text-sm font-medium text-white/75 backdrop-blur-xl"
              >
                {logo}
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          id="services"
          variants={sectionVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.12 }}
          className="space-y-5"
        >
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Expertises IA haute-conversion</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {services.map((service) => (
              <motion.div
                key={service.title}
                variants={itemVariants}
                className="shimmer-border spotlight-section group rounded-3xl bg-gradient-to-br from-cyan-200/35 via-violet-300/25 to-blue-300/35 p-[1px] transition duration-300 hover:-translate-y-1"
              >
                <TiltGlassCard className="h-full rounded-3xl border border-white/15 bg-white/[0.07] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_15px_35px_rgba(7,16,42,0.45)] backdrop-blur-2xl">
                  <service.icon className="h-8 w-8 text-cyan-200" />
                  <h3 className="font-display mt-4 text-xl font-semibold">{service.title}</h3>
                  <p className="mt-2 text-sm text-white/70">{service.text}</p>
                </TiltGlassCard>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          variants={sectionVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.14 }}
          className="space-y-6"
        >
          <motion.div variants={itemVariants} className="space-y-2">
            <p className="text-sm uppercase tracking-[0.2em] text-cyan-100/70">
              Pour qui nous concevons
            </p>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              La performance clinique, sans compromis
            </h2>
          </motion.div>
          <div className="grid gap-4 md:grid-cols-3">
            {audiences.map((audience) => (
              <motion.div
                key={audience.title}
                variants={itemVariants}
                className="rounded-3xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur-2xl"
              >
                <audience.icon className="h-6 w-6 text-cyan-200" />
                <h3 className="font-display mt-4 text-xl font-semibold">{audience.title}</h3>
                <p className="mt-2 text-sm text-white/70">{audience.text}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          variants={sectionVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="spotlight-section shimmer-border rounded-3xl border border-cyan-200/20 bg-gradient-to-r from-white/10 via-cyan-500/10 to-violet-500/10 p-6 backdrop-blur-2xl"
        >
          <motion.div variants={itemVariants} className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
            <div className="space-y-4">
              <p className="inline-flex items-center gap-2 rounded-full border border-cyan-300/35 bg-cyan-500/10 px-3 py-1 text-xs uppercase tracking-[0.22em] text-cyan-100">
                <LayoutDashboard className="h-3.5 w-3.5" /> NOVAPRO inspired
              </p>
              <h2 className="font-display text-3xl font-bold">
                Pilotage de projet premium, 24/7
              </h2>
              <p className="text-white/75">
                Un tableau de bord simple pour suivre vos chiffres, vos taches et l'avancement du
                projet en temps reel.
              </p>
              <div className="grid gap-3 text-sm text-white/80 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/15 bg-black/25 p-3">
                  <p className="font-semibold text-cyan-100">Visibilite totale</p>
                  <p className="mt-1 text-white/65">Timeline, backlog, priorites critiques.</p>
                </div>
                <div className="rounded-2xl border border-white/15 bg-black/25 p-3">
                  <p className="font-semibold text-cyan-100">Alignement garanti</p>
                  <p className="mt-1 text-white/65">Validation continue medicale + technique.</p>
                </div>
                <div className="rounded-2xl border border-white/15 bg-black/25 p-3">
                  <p className="font-semibold text-cyan-100">Communication directe</p>
                  <p className="mt-1 text-white/65">Chef de projet dedie et disponible.</p>
                </div>
              </div>
            </div>
            <motion.div
              variants={itemVariants}
              className="relative min-h-[280px] overflow-hidden rounded-2xl border border-white/20 bg-black/25"
            >
              <video
                className="h-full w-full object-cover"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster="/image website/Pilotage de projet 247.png"
              >
                <source src="/hero-video-matrix.mp4" type="video/mp4" />
                <source src="/image website/video matrix.mp4" type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10" />
            </motion.div>
          </motion.div>
        </motion.section>

        <motion.section
          id="lea"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.55 }}
          className="spotlight-section grid gap-6 rounded-3xl border border-cyan-200/20 bg-white/5 p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.09),0_0_34px_rgba(79,32,148,0.2)] backdrop-blur-2xl lg:grid-cols-2"
        >
          <div className="space-y-4">
            <p className="inline-flex items-center gap-2 rounded-full border border-violet-300/45 bg-violet-400/10 px-3 py-1 text-xs font-medium text-violet-200">
              <Sparkles className="h-3.5 w-3.5" />
              Lea Medical AI Pro
            </p>
            <h2 className="font-display text-3xl font-bold">Lea, la reponse aux deserts medicaux</h2>
            <p className="text-white/75">
              Lea opere avec une precision chirurgicale, une disponibilite 24/7 et une logique
              RGPD compliant. Elle absorbe la surcharge administrative, qualifie chaque demande et
              redonne du temps medical utile a vos equipes.
            </p>
            <div className="grid gap-3 text-sm text-white/80 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/15 bg-black/25 p-3">
                <CalendarClock className="mb-2 h-5 w-5 text-cyan-200" />
                Orchestration des plannings en continu
              </div>
              <div className="rounded-2xl border border-white/15 bg-black/25 p-3">
                <Stethoscope className="mb-2 h-5 w-5 text-cyan-200" />
                Parcours patient ultra-fluidifie
              </div>
            </div>
            <MagneticButton href="#contact">Demander une demo Lea</MagneticButton>
          </div>
          <div className="space-y-4">
            <div className="neon-rotating-frame relative mx-auto max-w-[320px] rounded-3xl p-[1px]">
              <div className="relative overflow-hidden rounded-3xl border border-violet-200/30 bg-black/40 p-2">
                <Image
                  src="/image website/lea-assistante.png"
                  alt="Lea Assistante IA"
                  width={640}
                  height={640}
                  className="h-auto w-full rounded-2xl object-cover"
                  priority
                />
              </div>
            </div>
            <LeaChatDemo />
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-cyan-300/30 bg-cyan-400/10 p-4 text-center backdrop-blur-xl">
                <ChartNoAxesCombined className="mx-auto mb-2 h-5 w-5 text-cyan-200" />
                <p className="text-2xl font-semibold text-cyan-100">1 284</p>
                <p className="text-xs uppercase tracking-wider text-white/65">Demandes traitees/mois</p>
              </div>
              <div className="rounded-2xl border border-violet-300/30 bg-violet-400/10 p-4 text-center backdrop-blur-xl">
                <Timer className="mx-auto mb-2 h-5 w-5 text-violet-200" />
                <p className="text-2xl font-semibold text-violet-100">43h</p>
                <p className="text-xs uppercase tracking-wider text-white/65">Charge admin reduite/sem.</p>
              </div>
              <div className="rounded-2xl border border-blue-300/30 bg-blue-400/10 p-4 text-center backdrop-blur-xl">
                <TrendingUp className="mx-auto mb-2 h-5 w-5 text-blue-100" />
                <p className="text-2xl font-semibold text-blue-100">98.7%</p>
                <p className="text-xs uppercase tracking-wider text-white/65">Satisfaction patient</p>
              </div>
            </div>
          </div>
        </motion.section>

        <motion.section
          id="projets"
          variants={sectionVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.12 }}
          className="space-y-6"
        >
          <motion.div variants={itemVariants} className="flex items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-sm uppercase tracking-[0.2em] text-cyan-100/70">Nos services</p>
              <h2 className="font-display text-3xl font-bold sm:text-4xl">
                Services premium pour votre croissance
              </h2>
            </div>
            <a
              href="#contact"
              className="hidden items-center gap-2 text-sm text-cyan-200 transition hover:text-cyan-100 sm:inline-flex"
            >
              Lancer votre projet <ArrowRight className="h-4 w-4" />
            </a>
          </motion.div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {caseStudies.map((item) => (
              <motion.article
                key={item.src}
                variants={itemVariants}
                className="group overflow-hidden rounded-2xl border border-white/15 bg-white/[0.05]"
              >
                <div className="relative h-48">
                  <Image src={item.src} alt={item.title} fill className="object-cover transition duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                </div>
                <div className="p-4">
                  <p className="text-sm text-white/85">{item.title}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.section>

        <motion.section
          variants={sectionVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.18 }}
          className="space-y-6"
        >
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Ils nous confient leur croissance</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {["Nova Health", "Zenith Labs", "Orion Clinic", "Pulse Ventures"].map((brand) => (
              <motion.div
                key={brand}
                variants={itemVariants}
                className="rounded-2xl border border-white/15 bg-white/5 px-4 py-5 text-center text-sm font-medium tracking-wide text-white/75 backdrop-blur-xl"
              >
                {brand}
              </motion.div>
            ))}
          </div>
          <motion.div
            variants={itemVariants}
            className="spotlight-section shimmer-border rounded-3xl border border-cyan-200/20 bg-gradient-to-r from-white/10 via-cyan-500/10 to-violet-500/10 p-6 backdrop-blur-2xl"
          >
            <Quote className="mb-3 h-6 w-6 text-cyan-200" />
            <p className="text-lg leading-relaxed text-white/85">
              Leur execution combine elegance, rapidite et discipline. Nous avons gagne en
              productivite medicale sans jamais compromettre la qualite ni la conformite.
            </p>
            <p className="mt-4 text-sm text-cyan-100/90">Direction Operations - Orion Clinic</p>
          </motion.div>
        </motion.section>

        <motion.section
          id="contact"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.55 }}
          className="spotlight-section grid gap-6 lg:grid-cols-[1fr_1.1fr]"
        >
          <div className="space-y-4">
            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              Construisons votre systeme IA premium
            </h2>
            <p className="text-white/75">
              Decrivez votre contexte et recevez un plan d&apos;execution sur-mesure: performance
              clinique, excellence operationnelle et securite des donnees.
            </p>
            <div className="rounded-2xl border border-violet-300/25 bg-violet-500/10 p-4 text-sm text-violet-100/90 backdrop-blur-xl">
              <Rocket className="mb-2 h-5 w-5" />
              Delai moyen: 14 jours pour une premiere version operationnelle.
            </div>
          </div>
          <ContactForm />
        </motion.section>
      </main>
    </div>
  );
}
