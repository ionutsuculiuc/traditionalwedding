"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import FlipCountdown from "@/components/FlipCountdown";

// ═══════ ANIMATION CONSTANTS ═══════
const folkEase = [0.25, 0.1, 0.25, 1] as const;
const viewportOnce = { once: true, amount: 0.2 } as const;

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: viewportOnce,
  transition: { duration: 0.8, ease: folkEase },
};

const staggerChild = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: folkEase },
};

// Imagini pentru sectiunea Povestea Noastra
const storyImages = [
  "https://images.unsplash.com/photo-1627760269015-42b2ad6a0f2e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
  "https://images.unsplash.com/photo-1509936472642-afa198a60027?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
  "https://images.unsplash.com/photo-1636288087131-7e912d7d37cf?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
  "https://images.unsplash.com/photo-1612118231574-3dad97d26ecf?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
  "https://images.unsplash.com/photo-1759307278083-852eb23b6e98?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
];

// Programul Zilei - cu datini si obiceiuri
const scheduleEvents = [
  {
    time: "14:00",
    event: "Cununia religioasa la biserica din sat",
    image: "https://images.unsplash.com/photo-1624491989238-421f04e59b5e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
  },
  {
    time: "15:30",
    event: "Alaiul mirilor prin sat cu taraf",
    image: "https://images.unsplash.com/photo-1751280982357-4aa45a076776?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
  },
  {
    time: "16:30",
    event: "Primirea invitatilor cu paine, sare si palinca",
    image: "https://images.unsplash.com/photo-1544169086-da2d0dc39330?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
  },
  {
    time: "17:00",
    event: "Masa mare cu bucate traditionale si sarmale",
    image: "https://images.unsplash.com/photo-1592417817038-d13fd7342605?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
  },
  {
    time: "19:00",
    event: "Primul dans & Hora mare",
    image: "https://images.unsplash.com/photo-1627760269015-42b2ad6a0f2e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
  },
  {
    time: "21:00",
    event: "Strigaturi, jocuri populare si taraf",
    image: "https://images.unsplash.com/photo-1650238211675-0936293f49e1?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
  },
  {
    time: "23:00",
    event: "Furtul miresei & Colacul cel mare",
    image: "https://images.unsplash.com/photo-1567177729328-d8ce1beef8f0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
  },
];

// Motiv traditional SVG - romb cusut (cross-stitch diamond)
function FolkDiamond({ className = "w-4 h-4", color = "currentColor" }: { className?: string; color?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill={color}>
      <rect x="7" y="0" width="2" height="2" />
      <rect x="5" y="2" width="2" height="2" />
      <rect x="9" y="2" width="2" height="2" />
      <rect x="3" y="4" width="2" height="2" />
      <rect x="7" y="4" width="2" height="2" />
      <rect x="11" y="4" width="2" height="2" />
      <rect x="1" y="6" width="2" height="2" />
      <rect x="5" y="6" width="2" height="2" />
      <rect x="9" y="6" width="2" height="2" />
      <rect x="13" y="6" width="2" height="2" />
      <rect x="3" y="8" width="2" height="2" />
      <rect x="7" y="8" width="2" height="2" />
      <rect x="11" y="8" width="2" height="2" />
      <rect x="5" y="10" width="2" height="2" />
      <rect x="9" y="10" width="2" height="2" />
      <rect x="7" y="12" width="2" height="2" />
    </svg>
  );
}

// Separator traditional cu motiv cusut
function FolkSeparator({ light = false }: { light?: boolean }) {
  const lineColor = light ? "bg-wheat-light/50" : "bg-wheat";
  const diamondColor = light ? "text-wheat-light" : "text-folk-red";
  return (
    <div className="flex items-center justify-center gap-2">
      <div className={`w-8 h-px ${lineColor}`} />
      <FolkDiamond className="w-3 h-3" color={diamondColor === "text-folk-red" ? "var(--folk-red)" : "var(--wheat-light)"} />
      <div className={`w-4 h-px ${lineColor}`} />
      <FolkDiamond className="w-4 h-4" color={diamondColor === "text-folk-red" ? "var(--folk-red)" : "var(--wheat-light)"} />
      <div className={`w-4 h-px ${lineColor}`} />
      <FolkDiamond className="w-3 h-3" color={diamondColor === "text-folk-red" ? "var(--folk-red)" : "var(--wheat-light)"} />
      <div className={`w-8 h-px ${lineColor}`} />
    </div>
  );
}

// Gallery images
const galleryImages = [
  "https://images.unsplash.com/photo-1612118231574-3dad97d26ecf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1599082786861-4f1f038a9fb5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1636288087131-7e912d7d37cf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1627760269015-42b2ad6a0f2e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1660776804501-81056c609a56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1674141302060-bf17962b5d9a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1567177729328-d8ce1beef8f0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1563480022552-193193750025?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
];

export default function WeddingPage() {
  const [showNavbar, setShowNavbar] = useState(false);
  const [currentStoryImage, setCurrentStoryImage] = useState(0);
  const [currentScheduleEvent, setCurrentScheduleEvent] = useState(0);
  const [rsvpSubmitted, setRsvpSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    attending: "yes",
    guests: "1",
    message: "",
  });

  const weddingDate = new Date("2026-08-15T14:00:00");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRsvpSubmitted(true);
  };

  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = window.innerHeight;
      setShowNavbar(window.scrollY > heroHeight - 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStoryImage((prev) => (prev + 1) % storyImages.length);
    }, 5000);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentScheduleEvent((prev) => (prev + 1) % scheduleEvents.length);
    }, 4000);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen bg-linen">
      {/* ═══════ NAVBAR ═══════ */}
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50"
        initial={{ y: -100, opacity: 0 }}
        animate={showNavbar ? { y: 0, opacity: 1 } : { y: -100, opacity: 0 }}
        transition={{ duration: 0.5, ease: folkEase }}
      >
        <div className="bg-linen/95 backdrop-blur-md shadow-sm">
          <div className="traditional-border" />
          <div className="max-w-6xl mx-auto px-4 md:px-6 py-3 md:py-4">
            <div className="flex items-center justify-center">
              <div className="flex items-center gap-2 md:gap-3">
                <FolkDiamond className="w-3 h-3 md:w-4 md:h-4" color="var(--folk-red)" />
                <div className="h-px w-6 md:w-8 bg-clay" />
                <h1 className="font-kogaion text-xl md:text-2xl text-wood tracking-wide">
                  Ioana & Mihai
                </h1>
                <div className="h-px w-6 md:w-8 bg-clay" />
                <FolkDiamond className="w-3 h-3 md:w-4 md:h-4" color="var(--folk-red)" />
              </div>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* ═══════ HERO ═══════ */}
      <section className="relative min-h-screen flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1753081490091-37ce36d8bbd8?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')"
          }}
        />
        <div className="absolute inset-0 bg-black/50" />

        {/* Motiv traditional - colt stanga sus */}
        <motion.div
          className="absolute top-6 left-6 md:top-10 md:left-10 opacity-25"
          initial={{ opacity: 0, rotate: -90 }}
          animate={{ opacity: 0.25, rotate: 0 }}
          transition={{ duration: 1.5, delay: 0.5, ease: folkEase }}
        >
          <svg className="w-20 h-20 md:w-28 md:h-28" viewBox="0 0 100 100" fill="none">
            {/* Romb mare exterior */}
            <rect x="46" y="4" width="8" height="8" fill="var(--wheat-light)" />
            <rect x="38" y="12" width="8" height="8" fill="var(--folk-red)" />
            <rect x="54" y="12" width="8" height="8" fill="var(--folk-red)" />
            <rect x="30" y="20" width="8" height="8" fill="var(--wheat-light)" />
            <rect x="46" y="20" width="8" height="8" fill="var(--forest)" />
            <rect x="62" y="20" width="8" height="8" fill="var(--wheat-light)" />
            <rect x="22" y="28" width="8" height="8" fill="var(--folk-red)" />
            <rect x="38" y="28" width="8" height="8" fill="var(--wheat-light)" />
            <rect x="54" y="28" width="8" height="8" fill="var(--wheat-light)" />
            <rect x="70" y="28" width="8" height="8" fill="var(--folk-red)" />
            <rect x="14" y="36" width="8" height="8" fill="var(--wheat-light)" />
            <rect x="30" y="36" width="8" height="8" fill="var(--folk-red)" />
            <rect x="46" y="36" width="8" height="8" fill="var(--folk-red)" />
            <rect x="62" y="36" width="8" height="8" fill="var(--folk-red)" />
            <rect x="78" y="36" width="8" height="8" fill="var(--wheat-light)" />
            {/* Simetric jos */}
            <rect x="22" y="44" width="8" height="8" fill="var(--folk-red)" />
            <rect x="38" y="44" width="8" height="8" fill="var(--wheat-light)" />
            <rect x="54" y="44" width="8" height="8" fill="var(--wheat-light)" />
            <rect x="70" y="44" width="8" height="8" fill="var(--folk-red)" />
            <rect x="30" y="52" width="8" height="8" fill="var(--wheat-light)" />
            <rect x="46" y="52" width="8" height="8" fill="var(--forest)" />
            <rect x="62" y="52" width="8" height="8" fill="var(--wheat-light)" />
            <rect x="38" y="60" width="8" height="8" fill="var(--folk-red)" />
            <rect x="54" y="60" width="8" height="8" fill="var(--folk-red)" />
            <rect x="46" y="68" width="8" height="8" fill="var(--wheat-light)" />
          </svg>
        </motion.div>

        {/* Motiv traditional - colt dreapta sus */}
        <motion.div
          className="absolute top-6 right-6 md:top-10 md:right-10 opacity-25"
          initial={{ opacity: 0, rotate: 90 }}
          animate={{ opacity: 0.25, rotate: 0 }}
          transition={{ duration: 1.5, delay: 0.5, ease: folkEase }}
        >
          <svg className="w-20 h-20 md:w-28 md:h-28" viewBox="0 0 100 100" fill="none">
            <rect x="46" y="4" width="8" height="8" fill="var(--wheat-light)" />
            <rect x="38" y="12" width="8" height="8" fill="var(--folk-red)" />
            <rect x="54" y="12" width="8" height="8" fill="var(--folk-red)" />
            <rect x="30" y="20" width="8" height="8" fill="var(--wheat-light)" />
            <rect x="46" y="20" width="8" height="8" fill="var(--forest)" />
            <rect x="62" y="20" width="8" height="8" fill="var(--wheat-light)" />
            <rect x="22" y="28" width="8" height="8" fill="var(--folk-red)" />
            <rect x="38" y="28" width="8" height="8" fill="var(--wheat-light)" />
            <rect x="54" y="28" width="8" height="8" fill="var(--wheat-light)" />
            <rect x="70" y="28" width="8" height="8" fill="var(--folk-red)" />
            <rect x="14" y="36" width="8" height="8" fill="var(--wheat-light)" />
            <rect x="30" y="36" width="8" height="8" fill="var(--folk-red)" />
            <rect x="46" y="36" width="8" height="8" fill="var(--folk-red)" />
            <rect x="62" y="36" width="8" height="8" fill="var(--folk-red)" />
            <rect x="78" y="36" width="8" height="8" fill="var(--wheat-light)" />
            <rect x="22" y="44" width="8" height="8" fill="var(--folk-red)" />
            <rect x="38" y="44" width="8" height="8" fill="var(--wheat-light)" />
            <rect x="54" y="44" width="8" height="8" fill="var(--wheat-light)" />
            <rect x="70" y="44" width="8" height="8" fill="var(--folk-red)" />
            <rect x="30" y="52" width="8" height="8" fill="var(--wheat-light)" />
            <rect x="46" y="52" width="8" height="8" fill="var(--forest)" />
            <rect x="62" y="52" width="8" height="8" fill="var(--wheat-light)" />
            <rect x="38" y="60" width="8" height="8" fill="var(--folk-red)" />
            <rect x="54" y="60" width="8" height="8" fill="var(--folk-red)" />
            <rect x="46" y="68" width="8" height="8" fill="var(--wheat-light)" />
          </svg>
        </motion.div>

        <div className="relative z-10 text-center px-4 md:px-6 py-16 md:py-20">
          <motion.p
            className="text-wheat-light tracking-[0.15em] md:tracking-[0.25em] uppercase text-xs md:text-sm mb-4 md:mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: folkEase }}
          >
            Cu bucurie in suflet, va poftim la nunta noastra
          </motion.p>

          <motion.h1
            className="font-kogaion text-5xl md:text-8xl text-white mb-4 drop-shadow-lg"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: folkEase }}
          >
            Ioana & Mihai
          </motion.h1>

          {/* Separator folk cusut */}
          <motion.div
            className="flex items-center justify-center gap-2 md:gap-3 my-6 md:my-8"
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.7, ease: folkEase }}
          >
            <div className="h-px w-8 md:w-12 bg-wheat/60" />
            <FolkDiamond className="w-3 h-3" color="var(--wheat-light)" />
            <div className="h-px w-4 md:w-6 bg-wheat/60" />
            <svg className="w-6 h-6 md:w-7 md:h-7 text-folk-red" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
            <div className="h-px w-4 md:w-6 bg-wheat/60" />
            <FolkDiamond className="w-3 h-3" color="var(--wheat-light)" />
            <div className="h-px w-8 md:w-12 bg-wheat/60" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.9, ease: folkEase }}
          >
            <p className="text-2xl md:text-3xl text-white/90 font-light">
              15 August 2026
            </p>
            <p className="text-base md:text-lg text-white/60 mt-2 italic">
              dupa datina strabuna
            </p>
          </motion.div>

          {/* Flip Clock Countdown */}
          <motion.div
            className="mt-10 md:mt-16 flex justify-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.1, ease: folkEase }}
          >
            <FlipCountdown to={weddingDate} />
          </motion.div>

          <motion.a
            href="#rsvp"
            className="inline-block mt-8 md:mt-12 px-6 md:px-8 py-3 bg-folk-red text-linen rounded-sm hover:bg-folk-red-dark transition-colors shadow-lg text-sm md:text-base border border-wheat/30"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.3, ease: folkEase }}
          >
            Confirma Prezenta
          </motion.a>
        </div>
      </section>

      {/* ═══════ DIVIDER Hero -> Poveste ═══════ */}
      <div className="relative z-30 h-0">
        <div className="absolute top-0 left-0 right-0 traditional-border-light -translate-y-1/2" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="p-2 md:p-3 rounded-sm bg-wood/90 backdrop-blur-md border border-wheat/30 shadow-lg">
            <svg className="w-5 h-5 md:w-6 md:h-6 text-wheat-light" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="8" cy="12" r="5" />
              <circle cx="16" cy="12" r="5" />
            </svg>
          </div>
        </div>
      </div>

      {/* ═══════ POVESTEA NOASTRA ═══════ */}
      <section className="relative py-16 md:py-24 pb-24 md:pb-32 px-4 md:px-6 overflow-hidden">
        <div className="absolute inset-0">
          {storyImages.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-1000 ease-in-out ${
                index === currentStoryImage ? "opacity-100" : "opacity-0"
              }`}
              style={{ backgroundImage: `url('${image}')` }}
            />
          ))}
          <div
            className="absolute inset-0 bg-black/65"
            style={{
              maskImage: "linear-gradient(to bottom, transparent 0%, black 15%, black 100%)",
              WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 15%, black 100%)"
            }}
          />
        </div>

        {/* Wave divider jos */}
        <div className="absolute bottom-0 left-0 right-0 h-24 overflow-hidden">
          <svg className="absolute bottom-0 w-full h-24" viewBox="0 0 1440 96" preserveAspectRatio="none">
            <path d="M0,96 L0,48 Q720,0 1440,48 L1440,96 Z" fill="var(--linen-dark)" />
          </svg>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.h2
            className="font-kogaion text-3xl md:text-4xl text-white mb-4"
            {...fadeUp}
          >
            Povestea Noastra
          </motion.h2>
          <motion.div {...fadeUp} transition={{ duration: 0.8, delay: 0.1, ease: folkEase }}>
            <FolkSeparator light />
          </motion.div>

          <motion.div
            className="mt-8 md:mt-12"
            initial="initial"
            whileInView="whileInView"
            viewport={viewportOnce}
            variants={{
              initial: {},
              whileInView: { transition: { staggerChildren: 0.2 } },
            }}
          >
            <motion.p
              className="text-lg text-white/90 leading-relaxed mb-8"
              variants={{
                initial: { opacity: 0, y: 40 },
                whileInView: { opacity: 1, y: 0, transition: { duration: 0.8, ease: folkEase } },
              }}
            >
              Ne-am cunoscut la hora satului, intr-o seara de vara cand lautarii
              cantau din viori si lumea dansa pana-n zori. Ochii ni s-au intalnit
              peste focul taberei si de atunci drumurile noastre s-au impletit
              ca firele de la razboi, tesand impreuna o poveste frumoasa.
            </motion.p>

            <motion.p
              className="text-lg text-white/90 leading-relaxed"
              variants={{
                initial: { opacity: 0, y: 40 },
                whileInView: { opacity: 1, y: 0, transition: { duration: 0.8, ease: folkEase } },
              }}
            >
              Dupa ani in care am crescut impreuna, e timpul sa ne legam destinele
              in fata altarului, asa cum au facut si parintii si bunicii nostri.
              Va poftim cu drag sa fiti alaturi de noi.
            </motion.p>
          </motion.div>

          <motion.div
            className="mt-12 md:mt-16 grid grid-cols-3 gap-4 md:gap-8"
            initial="initial"
            whileInView="whileInView"
            viewport={viewportOnce}
            variants={{
              initial: {},
              whileInView: { transition: { staggerChildren: 0.2 } },
            }}
          >
            <motion.div
              className="text-center"
              variants={{
                initial: { opacity: 0, y: 40 },
                whileInView: { opacity: 1, y: 0, transition: { duration: 0.8, ease: folkEase } },
              }}
            >
              <div className="relative w-24 h-16 md:w-36 md:h-24 mx-auto mb-2 md:mb-4 flex items-center justify-center">
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 60" fill="none">
                  <path d="M10,45 L90,45 A10,10 0 0,0 90,45 A15,15 0 0,0 75,25 A20,20 0 0,0 35,20 A15,15 0 0,0 10,35 A10,10 0 0,0 10,45 Z"
                    fill="rgba(44,24,16,0.4)"
                    stroke="var(--wheat)"
                    strokeWidth="1"
                  />
                </svg>
                <span className="relative z-10 text-base md:text-xl text-wheat-light mt-1 md:mt-2" style={{ fontFamily: "'Blantela', Georgia, serif", textShadow: "0 2px 4px rgba(0, 0, 0, 0.5)" }}>2020</span>
              </div>
              <h3 className="font-medium text-white text-sm md:text-base">Prima Intalnire</h3>
              <p className="text-sm text-white/60 mt-2">
                Vara 2020 - la hora din sat
              </p>
            </motion.div>
            <motion.div
              className="text-center"
              variants={{
                initial: { opacity: 0, y: 40 },
                whileInView: { opacity: 1, y: 0, transition: { duration: 0.8, ease: folkEase } },
              }}
            >
              <div className="relative w-24 h-16 md:w-36 md:h-24 mx-auto mb-2 md:mb-4 flex items-center justify-center">
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 60" fill="none">
                  <path d="M8,45 L92,45 A12,12 0 0,0 80,30 A18,18 0 0,0 50,12 A18,18 0 0,0 20,30 A12,12 0 0,0 8,45 Z"
                    fill="rgba(44,24,16,0.4)"
                    stroke="var(--wheat)"
                    strokeWidth="1"
                  />
                </svg>
                <span className="relative z-10 text-base md:text-xl text-wheat-light mt-1 md:mt-2" style={{ fontFamily: "'Blantela', Georgia, serif", textShadow: "0 2px 4px rgba(0, 0, 0, 0.5)" }}>2024</span>
              </div>
              <h3 className="font-medium text-white text-sm md:text-base">Cererea</h3>
              <p className="text-sm text-white/60 mt-2">
                Craciunul 2024 - sub brad
              </p>
            </motion.div>
            <motion.div
              className="text-center"
              variants={{
                initial: { opacity: 0, y: 40 },
                whileInView: { opacity: 1, y: 0, transition: { duration: 0.8, ease: folkEase } },
              }}
            >
              <div className="relative w-24 h-16 md:w-36 md:h-24 mx-auto mb-2 md:mb-4 flex items-center justify-center">
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 60" fill="none">
                  <path d="M5,45 L95,45 A8,8 0 0,0 85,35 A14,14 0 0,0 70,18 A22,22 0 0,0 30,22 A12,12 0 0,0 5,38 A8,8 0 0,0 5,45 Z"
                    fill="rgba(44,24,16,0.4)"
                    stroke="var(--wheat)"
                    strokeWidth="1"
                  />
                </svg>
                <span className="relative z-10 text-base md:text-xl text-wheat-light mt-1 md:mt-2" style={{ fontFamily: "'Blantela', Georgia, serif", textShadow: "0 2px 4px rgba(0, 0, 0, 0.5)" }}>2026</span>
              </div>
              <h3 className="font-medium text-white text-sm md:text-base">Nunta</h3>
              <p className="text-sm text-white/60 mt-2">
                Sfanta Maria 2026
              </p>
            </motion.div>
          </motion.div>

          <div className="flex justify-center gap-2 mt-12">
            {storyImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentStoryImage(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentStoryImage
                    ? "bg-wheat w-6"
                    : "bg-white/40 hover:bg-white/60"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ DETALII EVENIMENT ═══════ */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-linen-dark">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            className="font-kogaion text-3xl md:text-4xl text-wood mb-4 text-center"
            {...fadeUp}
          >
            Detalii Eveniment
          </motion.h2>
          <motion.div {...fadeUp} transition={{ duration: 0.8, delay: 0.1, ease: folkEase }}>
            <FolkSeparator />
          </motion.div>
          <div className="mt-10 md:mt-16" />

          <div className="grid md:grid-cols-2 gap-6 md:gap-12">
            {/* Ceremonie */}
            <motion.div
              className="bg-linen rounded-sm shadow-sm overflow-hidden border border-clay/20"
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={viewportOnce}
              transition={{ duration: 0.8, ease: folkEase }}
            >
              <div className="p-5 md:p-8 text-center">
                <div className="w-16 h-16 bg-folk-red/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-folk-red" fill="currentColor" viewBox="0 0 24 24">
                    <rect x="11" y="1" width="2" height="4" />
                    <rect x="9" y="2" width="6" height="2" />
                    <path d="M12 5L8 9H16L12 5Z" />
                    <rect x="8" y="9" width="8" height="6" />
                    <path d="M12 9L4 15H20L12 9Z" />
                    <rect x="4" y="15" width="16" height="7" />
                    <rect x="10" y="17" width="4" height="5" rx="2" fill="var(--linen)" />
                    <rect x="6" y="17" width="2" height="3" fill="var(--linen)" />
                    <rect x="16" y="17" width="2" height="3" fill="var(--linen)" />
                  </svg>
                </div>
                <h3 className="font-kogaion text-xl md:text-2xl text-wood mb-2">
                  Cununia Religioasa
                </h3>
                <p className="text-folk-red font-medium mb-4">Ora 14:00</p>
                <p className="text-wood-light mb-2">Biserica din lemn Sfantul Nicolae</p>
                <p className="text-clay text-sm">
                  Strada Bisericii nr. 5
                </p>
                <p className="text-clay text-sm">Bran, Judetul Brasov</p>
              </div>
              <div className="h-48 w-full">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2848.8444388398076!2d26.0970!3d44.4396!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDTCsDI2JzIyLjYiTiAyNsKwMDUnNDkuMiJF!5e0!3m2!1sen!2sro!4v1620000000000!5m2!1sen!2sro"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Locatie Biserica"
                />
              </div>
            </motion.div>

            {/* Petrecere */}
            <motion.div
              className="bg-linen rounded-sm shadow-sm overflow-hidden border border-clay/20"
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={viewportOnce}
              transition={{ duration: 0.8, delay: 0.15, ease: folkEase }}
            >
              <div className="p-5 md:p-8 text-center">
                <div className="w-16 h-16 bg-folk-red/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-folk-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                      d="M21 15.546c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.701 2.701 0 00-1.5-.454M9 6v2m3-2v2m3-2v2M9 3h.01M12 3h.01M15 3h.01M21 21v-7a2 2 0 00-2-2H5a2 2 0 00-2 2v7h18zm-3-9v-2a2 2 0 00-2-2H8a2 2 0 00-2 2v2h12z"
                    />
                  </svg>
                </div>
                <h3 className="font-kogaion text-xl md:text-2xl text-wood mb-2">
                  Masa Mare
                </h3>
                <p className="text-folk-red font-medium mb-4">Ora 17:00</p>
                <p className="text-wood-light mb-2">Conacul Boieresc Kalinderu</p>
                <p className="text-clay text-sm">
                  Drumul Branului nr. 12
                </p>
                <p className="text-clay text-sm">Bran, Judetul Brasov</p>
              </div>
              <div className="h-48 w-full">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2848.4!2d26.0853!3d44.4478!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40b1ff472f47f047%3A0x493384726f01f!2sCasa%20Vernescu!5e0!3m2!1sen!2sro!4v1620000000000!5m2!1sen!2sro"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Locatie Petrecere"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════ DIVIDER Detalii -> Program ═══════ */}
      <div className="relative z-30 h-0">
        <div className="absolute top-0 left-0 right-0 traditional-border -translate-y-1/2" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="p-2 md:p-3 rounded-sm bg-linen-dark border border-folk-red/30 shadow-lg">
            <svg className="w-5 h-5 md:w-6 md:h-6 text-folk-red" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 22h8M12 11v11M5.5 2h13l-1.5 9h-10L5.5 2z"/>
              <circle cx="9" cy="6" r="0.5" fill="currentColor"/>
              <circle cx="12" cy="5" r="0.5" fill="currentColor"/>
              <circle cx="15" cy="7" r="0.5" fill="currentColor"/>
            </svg>
          </div>
        </div>
      </div>

      {/* ═══════ PROGRAMUL ZILEI ═══════ */}
      <section className="relative py-16 md:py-24 px-4 md:px-6 overflow-hidden">
        <div className="absolute inset-0">
          {scheduleEvents.map((item, index) => (
            <div
              key={index}
              className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-1000 ease-in-out ${
                index === currentScheduleEvent ? "opacity-100" : "opacity-0"
              }`}
              style={{ backgroundImage: `url('${item.image}')` }}
            />
          ))}
          <div className="absolute inset-0 bg-wood/80" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto">
          <motion.h2
            className="font-kogaion text-3xl md:text-4xl text-white mb-4 text-center"
            {...fadeUp}
          >
            Randuiala Zilei
          </motion.h2>
          <motion.div {...fadeUp} transition={{ duration: 0.8, delay: 0.1, ease: folkEase }}>
            <FolkSeparator light />
          </motion.div>
          <div className="mt-10 md:mt-16" />

          <motion.div
            className="relative"
            initial="initial"
            whileInView="whileInView"
            viewport={viewportOnce}
            variants={{
              initial: {},
              whileInView: { transition: { staggerChildren: 0.1 } },
            }}
          >
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-wheat/20 md:-translate-x-1/2" />

            <div className="space-y-8 md:space-y-12">
              {scheduleEvents.map((item, index) => {
                const isActive = index === currentScheduleEvent;

                return (
                  <motion.div
                    key={index}
                    className={`relative transition-all duration-500 ${
                      isActive ? "scale-105" : "scale-100 opacity-60"
                    }`}
                    variants={{
                      initial: { opacity: 0, y: 40 },
                      whileInView: { opacity: 1, y: 0, transition: { duration: 0.8, ease: folkEase } },
                    }}
                  >
                    {/* Mobil */}
                    <div className="md:hidden flex items-start gap-4 pl-10">
                      <button
                        onClick={() => setCurrentScheduleEvent(index)}
                        className={`absolute left-4 -translate-x-1/2 rounded-full z-10 shadow-md transition-all duration-500 cursor-pointer ${
                          isActive
                            ? "w-5 h-5 bg-folk-red ring-4 ring-folk-red/30"
                            : "w-3 h-3 bg-wheat/50 mt-1"
                        }`}
                      />
                      <div className="flex-1">
                        <span className={`font-medium transition-all duration-500 ${isActive ? "text-wheat text-xl" : "text-white/60 text-lg"}`}>
                          {item.time}
                        </span>
                        <div className={`rounded-sm p-3 mt-2 transition-all duration-500 ${isActive ? "bg-folk-red/20 backdrop-blur-sm shadow-lg border border-wheat/20" : "bg-white/5"}`}>
                          <p className={`text-sm transition-all duration-500 ${isActive ? "text-white font-medium" : "text-white/60"}`}>
                            {item.event}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Desktop - alternant */}
                    <div className="hidden md:flex items-center">
                      <button
                        onClick={() => setCurrentScheduleEvent(index)}
                        className={`absolute left-1/2 -translate-x-1/2 rounded-full z-10 shadow-md transition-all duration-500 cursor-pointer hover:scale-125 ${
                          isActive
                            ? "w-6 h-6 bg-folk-red ring-4 ring-folk-red/30"
                            : "w-4 h-4 bg-wheat/50 hover:bg-wheat/80"
                        }`}
                      />

                      {index % 2 === 0 ? (
                        <>
                          <div className="w-1/2 pr-8 text-right">
                            <span className={`font-medium text-lg transition-all duration-500 ${isActive ? "text-wheat text-2xl" : "text-white/60"}`}>
                              {item.time}
                            </span>
                          </div>
                          <div className="w-1/2 pl-8">
                            <div className={`rounded-sm p-4 transition-all duration-500 ${isActive ? "bg-folk-red/20 backdrop-blur-sm shadow-lg border border-wheat/20" : "bg-white/5"}`}>
                              <p className={`transition-all duration-500 ${isActive ? "text-white font-medium" : "text-white/60"}`}>
                                {item.event}
                              </p>
                            </div>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="w-1/2 pr-8 text-right">
                            <div className={`rounded-sm p-4 transition-all duration-500 ${isActive ? "bg-folk-red/20 backdrop-blur-sm shadow-lg border border-wheat/20" : "bg-white/5"}`}>
                              <p className={`transition-all duration-500 ${isActive ? "text-white font-medium" : "text-white/60"}`}>
                                {item.event}
                              </p>
                            </div>
                          </div>
                          <div className="w-1/2 pl-8">
                            <span className={`font-medium text-lg transition-all duration-500 ${isActive ? "text-wheat text-2xl" : "text-white/60"}`}>
                              {item.time}
                            </span>
                          </div>
                        </>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════ DIVIDER Program -> Galerie ═══════ */}
      <div className="relative z-30 h-0">
        <div className="absolute top-0 left-0 right-0 traditional-border-light -translate-y-1/2" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="p-2 md:p-3 rounded-sm bg-linen-dark border border-folk-red/30 shadow-lg">
            <svg className="w-5 h-5 md:w-6 md:h-6 text-folk-red" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>
          </div>
        </div>
      </div>

      {/* ═══════ GALERIE FOTO ═══════ */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-linen-dark">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            className="font-kogaion text-3xl md:text-4xl text-wood mb-4 text-center"
            {...fadeUp}
          >
            Galerie Foto
          </motion.h2>
          <motion.div {...fadeUp} transition={{ duration: 0.8, delay: 0.1, ease: folkEase }}>
            <FolkSeparator />
          </motion.div>
          <div className="mt-10 md:mt-16" />

          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4"
            initial="initial"
            whileInView="whileInView"
            viewport={viewportOnce}
            variants={{
              initial: {},
              whileInView: { transition: { staggerChildren: 0.1 } },
            }}
          >
            {galleryImages.map((image, index) => (
              <motion.div
                key={index}
                className="aspect-square rounded-sm overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 cursor-pointer group border border-clay/20"
                variants={{
                  initial: { opacity: 0, scale: 0.85 },
                  whileInView: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: folkEase } },
                }}
              >
                <div
                  className="w-full h-full bg-cover bg-center group-hover:scale-110 transition-transform duration-500"
                  style={{ backgroundImage: `url('${image}')` }}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════ DIVIDER Galerie -> RSVP ═══════ */}
      <div className="relative z-30 h-0">
        <div className="absolute top-0 left-0 right-0 traditional-border -translate-y-1/2" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="p-2 md:p-3 rounded-sm bg-linen-dark border border-folk-red/30 shadow-lg">
            <svg className="w-5 h-5 md:w-6 md:h-6 text-folk-red" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 11l3 3L22 4"/>
              <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/>
            </svg>
          </div>
        </div>
      </div>

      {/* ═══════ RSVP ═══════ */}
      <section id="rsvp" className="relative py-16 md:py-24 px-4 md:px-6 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1574974915713-358cdd64ee47?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')"
          }}
        />
        <div className="absolute inset-0 bg-wood/60" />

        <div className="relative z-10 max-w-xl mx-auto">
          <motion.h2
            className="font-kogaion text-3xl md:text-4xl text-white mb-4 text-center drop-shadow-lg"
            {...fadeUp}
          >
            Confirma Prezenta
          </motion.h2>
          <motion.div {...fadeUp} transition={{ duration: 0.8, delay: 0.1, ease: folkEase }}>
            <FolkSeparator light />
          </motion.div>
          <motion.p
            className="text-center text-white/80 mb-8 md:mb-12 mt-6 drop-shadow text-sm md:text-base"
            {...fadeUp}
            transition={{ duration: 0.8, delay: 0.2, ease: folkEase }}
          >
            Va rugam sa ne dati de veste pana la Sfantul Ilie (20 Iulie 2026)
          </motion.p>

          <AnimatePresence mode="wait">
            {rsvpSubmitted ? (
              <motion.div
                key="success"
                className="text-center py-12 bg-linen/95 backdrop-blur-sm rounded-sm shadow-lg border border-clay/20"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: folkEase }}
              >
                <div className="w-16 h-16 bg-forest/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-forest" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-xl text-wood mb-2">
                  Multumim din suflet!
                </h3>
                <p className="text-clay">
                  Abia asteptam sa ne bucuram impreuna.
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                className="space-y-5 md:space-y-6 bg-linen/95 backdrop-blur-sm rounded-sm p-5 md:p-8 shadow-lg border border-clay/20"
                initial="initial"
                whileInView="whileInView"
                exit={{ opacity: 0, scale: 0.95 }}
                viewport={viewportOnce}
                variants={{
                  initial: {},
                  whileInView: { transition: { staggerChildren: 0.1 } },
                }}
              >
                <motion.div variants={staggerChild}>
                  <label className="block text-sm text-wood mb-2 font-medium">
                    Numele dumneavoastra *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-white border-2 border-clay/20 rounded-sm focus:outline-none focus:ring-2 focus:ring-folk-red focus:border-folk-red shadow-sm text-wood"
                    placeholder="Ion Popescu"
                  />
                </motion.div>

                <motion.div variants={staggerChild}>
                  <label className="block text-sm text-wood mb-2 font-medium">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-white border-2 border-clay/20 rounded-sm focus:outline-none focus:ring-2 focus:ring-folk-red focus:border-folk-red shadow-sm text-wood"
                    placeholder="ion@email.com"
                  />
                </motion.div>

                <motion.div variants={staggerChild}>
                  <label className="block text-sm text-wood mb-2 font-medium">
                    Veti fi alaturi de noi? *
                  </label>
                  <select
                    value={formData.attending}
                    onChange={(e) => setFormData({ ...formData, attending: e.target.value })}
                    className="w-full px-4 py-3 bg-white border-2 border-clay/20 rounded-sm focus:outline-none focus:ring-2 focus:ring-folk-red focus:border-folk-red shadow-sm text-wood"
                  >
                    <option value="yes">Da, cu mare drag</option>
                    <option value="no">Din pacate, nu putem ajunge</option>
                  </select>
                </motion.div>

                {formData.attending === "yes" && (
                  <motion.div variants={staggerChild}>
                    <label className="block text-sm text-wood mb-2 font-medium">
                      Cate suflete veniti?
                    </label>
                    <select
                      value={formData.guests}
                      onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                      className="w-full px-4 py-3 bg-white border-2 border-clay/20 rounded-sm focus:outline-none focus:ring-2 focus:ring-folk-red focus:border-folk-red shadow-sm text-wood"
                    >
                      <option value="1">1 persoana</option>
                      <option value="2">2 persoane</option>
                      <option value="3">3 persoane</option>
                      <option value="4">4 persoane</option>
                    </select>
                  </motion.div>
                )}

                <motion.div variants={staggerChild}>
                  <label className="block text-sm text-wood mb-2 font-medium">
                    Un cuvant de urare (optional)
                  </label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-3 bg-white border-2 border-clay/20 rounded-sm focus:outline-none focus:ring-2 focus:ring-folk-red focus:border-folk-red shadow-sm text-wood resize-none"
                    placeholder="Sa va fie casa de piatra..."
                  />
                </motion.div>

                <motion.button
                  type="submit"
                  className="w-full py-4 bg-folk-red text-linen rounded-sm hover:bg-folk-red-dark transition-colors font-medium border border-wheat/20"
                  variants={staggerChild}
                >
                  Trimite Confirmarea
                </motion.button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* ═══════ DIVIDER RSVP -> Informatii ═══════ */}
      <div className="relative z-30 h-0">
        <div className="absolute top-0 left-0 right-0 traditional-border-light -translate-y-1/2" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="p-2 md:p-3 rounded-sm bg-linen-dark border border-folk-red/30 shadow-lg">
            <svg className="w-5 h-5 md:w-6 md:h-6 text-folk-red" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <path d="M12 16v-4"/>
              <path d="M12 8h.01"/>
            </svg>
          </div>
        </div>
      </div>

      {/* ═══════ INFORMATII UTILE ═══════ */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-linen-dark">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            className="font-kogaion text-3xl md:text-4xl text-wood mb-4 text-center"
            {...fadeUp}
          >
            De Stiut
          </motion.h2>
          <motion.div {...fadeUp} transition={{ duration: 0.8, delay: 0.1, ease: folkEase }}>
            <FolkSeparator />
          </motion.div>
          <div className="mt-10 md:mt-16" />

          <motion.div
            className="grid md:grid-cols-3 gap-4 md:gap-8"
            initial="initial"
            whileInView="whileInView"
            viewport={viewportOnce}
            variants={{
              initial: {},
              whileInView: { transition: { staggerChildren: 0.15 } },
            }}
          >
            <motion.div
              className="bg-linen rounded-sm p-4 md:p-6 text-center border border-clay/20"
              variants={{
                initial: { opacity: 0, scale: 0.85 },
                whileInView: { opacity: 1, scale: 1, transition: { duration: 0.7, ease: folkEase } },
              }}
            >
              <div className="w-12 h-12 bg-folk-red/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-folk-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                    d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
                  />
                </svg>
              </div>
              <h3 className="font-medium text-wood mb-2">Portul</h3>
              <p className="text-sm text-clay">
                Noi vom purta costume populare.
                <br />
                Ii, catrintse si opinci sunt binevenite!
                <br />
                Sau tinuta eleganta in culori naturale.
              </p>
            </motion.div>

            <motion.div
              className="bg-linen rounded-sm p-4 md:p-6 text-center border border-clay/20"
              variants={{
                initial: { opacity: 0, scale: 0.85 },
                whileInView: { opacity: 1, scale: 1, transition: { duration: 0.7, ease: folkEase } },
              }}
            >
              <div className="w-12 h-12 bg-folk-red/10 rounded-full flex items-center justify-center mx-auto mb-4">
                {/* Spic de grau */}
                <svg className="w-6 h-6 text-folk-red" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                  <path d="M12 22V8"/>
                  <path d="M9 11c-1.5-1-2.5-3-2.5-5 2.5 0 4.5 1.5 5.5 3"/>
                  <path d="M15 11c1.5-1 2.5-3 2.5-5-2.5 0-4.5 1.5-5.5 3"/>
                  <path d="M9 7c-1.5-1-2.5-3-2.5-5 2.5 0 4.5 1.5 5.5 3"/>
                  <path d="M15 7c1.5-1 2.5-3 2.5-5-2.5 0-4.5 1.5-5.5 3"/>
                </svg>
              </div>
              <h3 className="font-medium text-wood mb-2">Daruri</h3>
              <p className="text-sm text-clay">
                Prezenta dumneavoastra este
                <br />
                cel mai de pret dar.
                <br />
                Veniti cu inima deschisa!
              </p>
            </motion.div>

            <motion.div
              className="bg-linen rounded-sm p-4 md:p-6 text-center border border-clay/20"
              variants={{
                initial: { opacity: 0, scale: 0.85 },
                whileInView: { opacity: 1, scale: 1, transition: { duration: 0.7, ease: folkEase } },
              }}
            >
              <div className="w-12 h-12 bg-folk-red/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-folk-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                  />
                </svg>
              </div>
              <h3 className="font-medium text-wood mb-2">Gazduire</h3>
              <p className="text-sm text-clay">
                Pensiunea Bran Village - 10% reducere
                <br />
                Cod: IOANAMHAI2026
                <br />
                In inima muntelui, aproape de noi.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══════ DIVIDER Informatii -> Footer ═══════ */}
      <div className="relative z-30 h-0">
        <div className="absolute top-0 left-0 right-0 traditional-border -translate-y-1/2" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="p-2 md:p-3 rounded-sm bg-wood border border-wheat/20 shadow-lg">
            <svg className="w-5 h-5 md:w-6 md:h-6 text-wheat" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="8" cy="12" r="5" />
              <circle cx="16" cy="12" r="5" />
            </svg>
          </div>
        </div>
      </div>

      {/* ═══════ FOOTER ═══════ */}
      <motion.footer
        className="py-12 md:py-16 px-4 md:px-6 bg-wood text-white text-center"
        initial="initial"
        whileInView="whileInView"
        viewport={viewportOnce}
        variants={{
          initial: {},
          whileInView: { transition: { staggerChildren: 0.15 } },
        }}
      >
        {/* Motiv cusut */}
        <motion.div
          className="flex items-center justify-center gap-3 mb-6"
          variants={staggerChild}
        >
          <FolkDiamond className="w-3 h-3" color="var(--folk-red)" />
          <div className="w-8 h-px bg-wheat/30" />
          <FolkDiamond className="w-4 h-4" color="var(--wheat)" />
          <div className="w-8 h-px bg-wheat/30" />
          <FolkDiamond className="w-3 h-3" color="var(--folk-red)" />
        </motion.div>

        <motion.h2
          className="font-kogaion text-2xl md:text-3xl mb-2 text-wheat-light"
          variants={staggerChild}
        >
          Ioana & Mihai
        </motion.h2>
        <motion.p className="text-clay-light/60 mb-2 italic text-sm" variants={staggerChild}>
          cu datini si cu drag
        </motion.p>
        <motion.p className="text-clay-light/50 mb-8" variants={staggerChild}>
          15 August 2026 - Sfanta Maria Mare
        </motion.p>

        <motion.div className="flex justify-center gap-6 mb-8" variants={staggerChild}>
          <a href="#" className="text-clay-light/40 hover:text-wheat transition-colors">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
          </a>
          <a href="#" className="text-clay-light/40 hover:text-wheat transition-colors">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
            </svg>
          </a>
        </motion.div>

        <motion.div className="mt-8 pt-8 border-t border-wheat/10" variants={staggerChild}>
          <p className="text-xs text-clay-light/30">
            #IoanasiMihai2026
          </p>
        </motion.div>
      </motion.footer>
    </div>
  );
}
