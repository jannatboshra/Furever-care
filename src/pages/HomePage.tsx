import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Bird,
  Cat,
  ChevronLeft,
  ChevronRight,
  Dog,
  Fish,
  Minus,
  PawPrint,
  PhoneCall,
  Play,
  Plus,
  Rabbit,
  ShieldPlus,
  Sparkles,
  Star,
  Tractor,
  Turtle,
} from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { PetImage } from '../components/ui/PetImage';
import { BRAND_CONFIG } from '../config/brand';
import { useCart } from '../context/CartContext';
import { usePetPreference } from '../context/PetPreferenceContext';
import { useToast } from '../context/ToastContext';
import { COMBOS_DATA } from '../data/combos';
import {
  EXPANDABLE_SERVICES,
  FLOATING_SERVICE_PILLS,
  HERO_DATA,
  TALL_SERVICES,
  TESTIMONIALS,
} from '../data/home';
import { formatCurrency } from '../lib/format';
import { PetType } from '../types';

const PET_CARDS: { type: PetType; icon: React.ComponentType<{ className?: string }>; caption: string }[] = [
  { type: 'Dogs', icon: Dog, caption: 'Toys, nutrition & joint care' },
  { type: 'Cats', icon: Cat, caption: 'Calm spaces & urinary care' },
  { type: 'Small Mammals', icon: Rabbit, caption: 'Rabbits, guinea pigs & hamsters' },
  { type: 'Birds', icon: Bird, caption: 'Perches, calcium & plumage' },
  { type: 'Fish', icon: Fish, caption: 'Water care & tranquil hides' },
  { type: 'Reptiles', icon: Sparkles, caption: 'Basking, minerals & gut health' },
  { type: 'Tortoises', icon: Turtle, caption: 'Shell care, UVB & soak sets' },
  { type: 'Farm Animals', icon: Tractor, caption: 'Minerals & barn first aid' },
];

export default function HomePage() {
  const { preferredPet, setPreferredPet } = usePetPreference();
  const { addCombo } = useCart();
  const { showToast } = useToast();

  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [expandedServiceId, setExpandedServiceId] = useState<string>('vaccinations');
  const [carouselIndex, setCarouselIndex] = useState(0);

  const heroRef = useRef<HTMLElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 72]);

  useEffect(() => {
    if (!carouselRef.current) return;
    const child = carouselRef.current.children[carouselIndex] as HTMLElement | undefined;
    if (child) {
      carouselRef.current.scrollTo({ left: child.offsetLeft, behavior: 'smooth' });
    }
  }, [carouselIndex]);

  const handleSelectPet = (pet: PetType) => {
    setPreferredPet(pet);
    showToast(`Preferred pet set to ${pet}. Stores will pre-filter for ${pet}.`, 'success');
  };

  return (
    <div className="space-y-20 sm:space-y-24 pb-8">
      {/* 1. Hero Section */}
      <section ref={heroRef} className="max-w-7xl mx-auto px-3 sm:px-6 pt-4">
        <div className="hero-gradient relative rounded-[28px] overflow-hidden text-white px-6 sm:px-10 lg:px-14 pt-10 pb-10 lg:py-14 shadow-[var(--shadow-card)]">
          {/* Parallax Decorative Typography */}
          <motion.div
            style={{ y: parallaxY }}
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-x-0 bottom-4 lg:bottom-8 flex justify-center lg:justify-end lg:pr-10 overflow-hidden"
          >
            <span className="text-[4.5rem] sm:text-[7.5rem] lg:text-[9.5rem] font-extrabold tracking-tight leading-none text-white/15 whitespace-nowrap">
              {HERO_DATA.decorativeWord}
            </span>
          </motion.div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Copy & Circular CTA */}
            <div className="lg:col-span-6 space-y-6">
              <p className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-xs px-4 py-1.5 text-xs font-semibold text-white">
                <PawPrint className="w-3.5 h-3.5 text-[#E3A867]" />
                Veterinary Clinic · Pharmacy · Essentials
              </p>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] font-extrabold leading-[1.06] tracking-[-0.03em] text-white">
                {HERO_DATA.headline}
              </h1>

              <p className="text-base sm:text-lg text-white/90 max-w-lg leading-relaxed">
                {HERO_DATA.description}
              </p>

              <div className="flex flex-wrap items-center gap-6 pt-2">
                {/* Big circular white button */}
                <a
                  href="#clinic-services"
                  className="group w-32 h-32 sm:w-36 sm:h-36 rounded-full bg-white text-[#1E1512] flex flex-col items-center justify-center text-center p-4 font-bold text-sm leading-tight shadow-[var(--shadow-float)] hover:scale-[1.04] active:scale-[0.98] transition-transform"
                >
                  <span className="mb-1.5">{HERO_DATA.ctaLabel}</span>
                  <span className="w-8 h-8 rounded-full bg-[#EDE8DE] text-[#6B1F10] flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </a>

                {/* Video Card */}
                <button
                  type="button"
                  onClick={() => setVideoModalOpen(true)}
                  className="group flex items-center gap-3.5 rounded-[20px] bg-white/15 backdrop-blur-md border border-white/25 p-3 pr-5 text-left hover:bg-white/25 transition-colors cursor-pointer"
                >
                  <div className="relative w-16 h-16 rounded-[14px] overflow-hidden shrink-0">
                    <PetImage
                      seed="srv-diag"
                      src="/src/assets/images/service_diagnostics_1795852355722.jpg"
                      alt="Happy Tails clinic tour thumbnail"
                      aspectRatio="1/1"
                    />
                    <span className="absolute inset-0 bg-[#1E1512]/35 flex items-center justify-center">
                      <span className="w-8 h-8 rounded-full bg-white text-[#6B1F10] flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                      </span>
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">{HERO_DATA.videoCard.title}</p>
                    <p className="text-xs text-white/80 mt-0.5">{HERO_DATA.videoCard.subtitle}</p>
                  </div>
                </button>
              </div>
            </div>

            {/* Right Hero Pet Image */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-md rounded-[26px] overflow-hidden shadow-[var(--shadow-float)] border-4 border-white/20">
                <PetImage
                  seed="hero-dog"
                  src={HERO_DATA.heroImageSrc}
                  alt="Smiling Golden Retriever sitting upright at Happy Tails Clinic"
                  aspectRatio="3/4"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Select Your Pet */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.4 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#6B1F10] mb-1.5">
              Personalize Your Visit
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1E1512]">
              Select Your Pet
            </h2>
          </div>
          {preferredPet ? (
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-sm text-[#6B5F59]">
                Filtering for <strong className="text-[#1E1512]">{preferredPet}</strong>
              </span>
              <Link to="/accessories">
                <Button size="sm" variant="primary">
                  Shop {preferredPet} Store
                </Button>
              </Link>
              <button
                type="button"
                onClick={() => setPreferredPet(null)}
                className="text-xs font-semibold text-[#6B1F10] hover:underline"
              >
                Reset
              </button>
            </div>
          ) : (
            <p className="text-sm text-[#6B5F59]">
              Choose your companion to pre-filter our accessories and veterinary pharmacy.
            </p>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3.5">
          {PET_CARDS.map((item) => {
            const Icon = item.icon;
            const selected = preferredPet === item.type;
            return (
              <button
                key={item.type}
                type="button"
                onClick={() => handleSelectPet(item.type)}
                className={`group rounded-[22px] p-4 text-center border transition-all duration-150 flex flex-col items-center cursor-pointer ${
                  selected
                    ? 'bg-[#6B1F10] text-white border-[#6B1F10] shadow-[var(--shadow-card)] -translate-y-0.5'
                    : 'bg-[#FBF7F2] text-[#1E1512] border-[#E7DDD3] hover:bg-[#EDE8DE] hover:-translate-y-0.5'
                }`}
              >
                <span
                  className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 transition-transform duration-200 group-hover:scale-110 ${
                    selected ? 'bg-white/15 text-white' : 'bg-white text-[#6B1F10] shadow-xs'
                  }`}
                >
                  <Icon className="w-6 h-6" />
                </span>
                <span className="text-sm font-bold leading-tight mb-1">{item.type}</span>
                <span
                  className={`text-[11px] leading-snug ${
                    selected ? 'text-white/80' : 'text-[#6B5F59]'
                  }`}
                >
                  {item.caption}
                </span>
              </button>
            );
          })}
        </div>
      </motion.section>

      {/* 3. Three Tall Service Cards */}
      <motion.section
        id="clinic-services"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.4 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#6B1F10] mb-1.5">
              Clinical Care
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1E1512]">
              Gentle Medicine, Built Around Trust
            </h2>
          </div>
          <Link to="/tools?tab=appointments">
            <Button variant="secondary" size="md">
              Book a Visit
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TALL_SERVICES.map((srv) => (
            <Link
              key={srv.id}
              to={srv.href}
              className="group rounded-[26px] bg-[#FBF7F2] border border-[#E7DDD3] overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:shadow-[var(--shadow-card)]"
            >
              <div className="p-6 pb-4 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center rounded-full bg-white border border-[#E7DDD3] px-3.5 py-1 text-xs font-semibold text-[#6B1F10]">
                    {srv.tag}
                  </span>
                  <span className="w-10 h-10 rounded-full bg-[#6B1F10] text-white flex items-center justify-center transition-transform duration-200 group-hover:rotate-45">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#1E1512] mb-2">{srv.title}</h3>
                  <p className="text-sm text-[#6B5F59] leading-relaxed">{srv.description}</p>
                </div>
              </div>
              <div className="px-4 pb-4">
                <PetImage
                  seed={srv.imageSeed}
                  src={srv.imageSrc}
                  alt={srv.title}
                  aspectRatio="4/3"
                  className="rounded-[20px]"
                  imgClassName="transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
            </Link>
          ))}
        </div>
      </motion.section>

      {/* 4. Cream "services" Section with Floating Pills & Expandable List */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.4 }}
        className="max-w-7xl mx-auto px-3 sm:px-6"
      >
        <div className="rounded-[28px] bg-[#EDE8DE] px-6 sm:px-10 lg:px-14 py-12 sm:py-16 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Heading + Decorative word + Floating Pills */}
            <div className="lg:col-span-5 space-y-6">
              <div className="relative">
                <span
                  aria-hidden="true"
                  className="block text-6xl sm:text-7xl font-extrabold tracking-tight text-[#6B1F10]/10 leading-none select-none mb-2"
                >
                  services
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1E1512] -mt-6 relative z-10">
                  Everything Your Pet Needs Under One Roof
                </h2>
              </div>
              <p className="text-sm sm:text-base text-[#6B5F59] leading-relaxed">
                From preventive puppy vaccinations to specialist exotic checkups and licensed prescriptions, our team coordinates care seamlessly.
              </p>

              {/* Floating gently rotated pills */}
              <div className="flex flex-wrap gap-3 pt-2">
                {FLOATING_SERVICE_PILLS.map((pill) => (
                  <motion.span
                    key={pill.label}
                    style={{ rotate: pill.rotate }}
                    whileHover={{ scale: 1.05, rotate: '0deg' }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#E7DDD3] px-4 py-2 text-xs sm:text-sm font-bold text-[#1E1512] shadow-xs"
                  >
                    <PawPrint className="w-3.5 h-3.5 text-[#6B1F10]" />
                    {pill.label}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* Right Expandable Services List */}
            <div className="lg:col-span-7 space-y-3">
              {EXPANDABLE_SERVICES.map((srv) => {
                const isOpen = expandedServiceId === srv.id;
                return (
                  <div
                    key={srv.id}
                    className="rounded-[22px] bg-white border border-[#E7DDD3] p-5 transition-shadow hover:shadow-xs"
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedServiceId(isOpen ? '' : srv.id)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <div>
                        <h3 className="text-lg font-bold text-[#1E1512]">{srv.title}</h3>
                        <p className="text-sm text-[#6B5F59] mt-1">{srv.short}</p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FBF7F2] border border-[#E7DDD3] px-3.5 py-2 text-xs font-bold text-[#6B1F10] shrink-0">
                        {isOpen ? 'Show Less' : 'Read More'}
                        {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                      </span>
                    </button>
                    {isOpen ? (
                      <div className="mt-4 pt-4 border-t border-[#E7DDD3]/70 text-sm text-[#6B5F59] leading-relaxed space-y-3">
                        <p>{srv.details}</p>
                        <Link
                          to="/tools"
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6B1F10] hover:underline"
                        >
                          Open Health Tools &amp; Scheduling <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </motion.section>

      {/* 5. Combos for New Parents Carousel */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.4 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#6B1F10] mb-1.5">
              Curated Starter Kits
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1E1512]">
              Combos for New Parents
            </h2>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setCarouselIndex((i) => Math.max(0, i - 1))}
              aria-label="Previous combo"
              className="w-10 h-10 rounded-full border border-[#E7DDD3] bg-white hover:border-[#6B1F10] flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setCarouselIndex((i) => Math.min(COMBOS_DATA.length - 1, i + 1))}
              aria-label="Next combo"
              className="w-10 h-10 rounded-full border border-[#E7DDD3] bg-white hover:border-[#6B1F10] flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <Link to="/combos" className="ml-2">
              <Button variant="secondary" size="sm">
                View All Combos
              </Button>
            </Link>
          </div>
        </div>

        <div
          ref={carouselRef}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 scrollbar-none"
        >
          {COMBOS_DATA.map((combo) => {
            const separateTotal = combo.whatsIncluded.reduce((s, i) => s + i.separatePrice, 0);
            const savings = Math.max(0, separateTotal - combo.price);
            return (
              <div
                key={combo.id}
                className="snap-start shrink-0 w-[85%] sm:w-[46%] lg:w-[32%] rounded-[24px] bg-white border border-[#E7DDD3] p-4 flex flex-col hover:shadow-[var(--shadow-card)] transition-shadow"
              >
                <Link to={`/combos/${combo.slug}`} className="block mb-4">
                  <PetImage
                    seed={combo.imageSeed}
                    src={combo.imageSrc}
                    alt={combo.name}
                    aspectRatio="4/3"
                    className="rounded-[18px]"
                  />
                </Link>
                <div className="flex items-center justify-between gap-2 text-xs text-[#6B5F59] mb-1">
                  <span>{combo.petType}</span>
                  <span className="font-semibold text-[#2F7D4F]">
                    Save {formatCurrency(savings)}
                  </span>
                </div>
                <Link
                  to={`/combos/${combo.slug}`}
                  className="text-lg font-bold text-[#1E1512] hover:text-[#6B1F10] transition-colors mb-1.5"
                >
                  {combo.name}
                </Link>
                <p className="text-xs text-[#6B5F59] line-clamp-2 mb-4 flex-1">{combo.tagline}</p>
                <div className="flex items-center justify-between pt-3 border-t border-[#E7DDD3]/70">
                  <div className="tabular-nums">
                    <span className="text-lg font-extrabold text-[#1E1512]">
                      {formatCurrency(combo.price)}
                    </span>
                    <span className="text-xs text-[#6B5F59] line-through ml-2">
                      {formatCurrency(separateTotal)}
                    </span>
                  </div>
                  <Button size="sm" onClick={() => addCombo(combo, 1)}>
                    Add Combo
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </motion.section>

      {/* 6. Pet Emergency 24/7 Banner */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.4 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="rounded-[28px] bg-[#6B1F10] text-white px-6 sm:px-10 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-[var(--shadow-card)]">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold text-[#E3A867]">
              <ShieldPlus className="w-4 h-4" />
              Pet Emergency 24/7
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Urgent Symptoms? Speak Directly With an On-Call Veterinarian
            </h2>
            <p className="text-sm text-white/85">
              Sudden ingestion, breathing trouble, or late-night injuries—our triage desk answers immediately day and night.
            </p>
          </div>
          <a
            href={BRAND_CONFIG.emergencyPhoneHref}
            className="inline-flex items-center gap-3 rounded-full bg-white text-[#1E1512] px-6 py-4 font-extrabold text-base hover:bg-[#EDE8DE] transition-colors shrink-0 shadow-md"
          >
            <PhoneCall className="w-5 h-5 text-[#6B1F10]" />
            <span className="tabular-nums">{BRAND_CONFIG.emergencyPhone}</span>
          </a>
        </div>
      </motion.section>

      {/* 7. Testimonials */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.4 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#6B1F10] mb-1.5">
            Loved by Pet Parents
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1E1512]">
            Stories From Happy Tails Families
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="rounded-[24px] bg-[#FBF7F2] border border-[#E7DDD3] p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-1" aria-label={`${t.rating} out of 5 stars`}>
                  {Array.from({ length: t.rating }).map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-[#E3A867] text-[#E3A867]" />
                  ))}
                </div>
                <p className="text-sm text-[#1E1512] leading-relaxed">“{t.quote}”</p>
              </div>
              <div className="flex items-center gap-3 pt-4 border-t border-[#E7DDD3]">
                <PetImage
                  seed={t.avatarSeed}
                  alt={t.name}
                  aspectRatio="1/1"
                  className="w-11 h-11 rounded-full shrink-0"
                />
                <div>
                  <p className="text-sm font-bold text-[#1E1512]">{t.name}</p>
                  <p className="text-xs text-[#6B5F59]">{t.petLabel}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Video Clinic Modal */}
      <Modal
        open={videoModalOpen}
        onClose={() => setVideoModalOpen(false)}
        title={HERO_DATA.videoCard.title}
        maxWidthClass="max-w-2xl"
      >
        <div className="space-y-4">
          <div className="relative rounded-[20px] overflow-hidden border border-[#E7DDD3]">
            <PetImage
              seed="srv-diag"
              src="/src/assets/images/service_diagnostics_1795852355722.jpg"
              alt="Happy Tails clinic walkthrough preview"
              aspectRatio="16/9"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1E1512]/80 via-transparent to-transparent flex items-end p-5">
              <div className="text-white">
                <p className="text-xs uppercase tracking-wider text-[#E3A867] font-bold">
                  Clinic Tour · {HERO_DATA.videoCard.duration}
                </p>
                <p className="text-base font-bold">
                  Fear-Free Exam Suites, Separate Feline Lounge &amp; In-House Diagnostics
                </p>
              </div>
            </div>
          </div>
          <p className="text-sm text-[#6B5F59] leading-relaxed">
            {HERO_DATA.videoCard.modalDescription}
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link to="/tools?tab=appointments" onClick={() => setVideoModalOpen(false)}>
              <Button variant="primary">Book an Appointment</Button>
            </Link>
            <Link to="/guides" onClick={() => setVideoModalOpen(false)}>
              <Button variant="secondary">Read Pet Care Guides</Button>
            </Link>
          </div>
        </div>
      </Modal>
    </div>
  );
}
