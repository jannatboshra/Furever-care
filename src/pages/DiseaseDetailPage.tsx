import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  PhoneCall,
  Pill,
  Play,
  ShieldAlert,
  Stethoscope,
  ZoomIn,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { EmptyState, PageSkeleton } from '../components/ui/Feedback';
import { Modal } from '../components/ui/Modal';
import { PetImage } from '../components/ui/PetImage';
import { BRAND_CONFIG } from '../config/brand';
import { getDiseaseBySlug } from '../services/catalogService';
import { DiseaseGuide } from '../types';

type TabKey = 'Symptoms' | 'Prevention' | 'Treatment' | 'Medicine Guidance';

export default function DiseaseDetailPage() {
  const { slug = 'canine-distemper' } = useParams<{ slug: string }>();
  const [disease, setDisease] = useState<DiseaseGuide | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<TabKey>('Symptoms');
  const [openStage, setOpenStage] = useState<'Initial' | 'Medium' | 'Final'>('Initial');
  const [videoOpen, setVideoOpen] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<{ seed: string; caption: string } | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setActiveTab('Symptoms');
    setOpenStage('Initial');
    getDiseaseBySlug(slug).then((data) => {
      if (active) {
        setDisease(data || null);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) return <PageSkeleton />;

  if (!disease) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16">
        <EmptyState
          title="Health guide not found"
          description="Browse our veterinary library to read care guides across dogs, cats, rabbits, birds, and tortoises."
          actionLabel="Back to Guides"
          onAction={() => {
            window.location.href = '/guides';
          }}
        />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <div>
        <Link
          to="/guides"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#6B5F59] hover:text-[#6B1F10]"
        >
          <ArrowLeft className="w-4 h-4" />
          All Pet Care Guides
        </Link>
      </div>

      {/* Hero */}
      <section className="rounded-[28px] bg-[#FBF7F2] border border-[#E7DDD3] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-center space-y-4">
          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <span className="rounded-full bg-[#EDE8DE] px-3 py-1 font-bold text-[#1E1512]">
              {disease.species.join(', ')}
            </span>
            <span
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1 font-bold ${
                disease.severity === 'High Urgency'
                  ? 'bg-[#C23B2E]/12 text-[#C23B2E]'
                  : 'bg-[#C98A1B]/15 text-[#9A670E]'
              }`}
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              {disease.severity}
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#1E1512]">
            {disease.name}
          </h1>
          <p className="text-base text-[#6B5F59] leading-relaxed">{disease.summary}</p>
        </div>
        <div className="lg:col-span-6">
          <PetImage
            seed={disease.heroImageSeed}
            src={disease.heroImageSrc}
            alt={disease.name}
            aspectRatio="16/9"
            className="h-full"
            priority
          />
        </div>
      </section>

      {/* Embedded Video Section */}
      <section className="rounded-[24px] bg-[#EDE8DE] p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-5">
          <button
            type="button"
            onClick={() => setVideoOpen(true)}
            className="group relative w-full rounded-[18px] overflow-hidden border border-[#E7DDD3] block cursor-pointer"
          >
            <PetImage
              seed={disease.heroImageSeed}
              src={disease.heroImageSrc}
              alt={disease.videoTitle}
              aspectRatio="16/9"
            />
            <span className="absolute inset-0 bg-[#1E1512]/35 flex items-center justify-center">
              <span className="w-14 h-14 rounded-full bg-white text-[#6B1F10] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <Play className="w-6 h-6 fill-current ml-0.5" />
              </span>
            </span>
          </button>
        </div>
        <div className="md:col-span-7 space-y-3">
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#6B1F10]">
            Veterinary Video Walkthrough · {disease.videoDuration}
          </p>
          <h2 className="text-2xl font-extrabold text-[#1E1512]">{disease.videoTitle}</h2>
          <p className="text-sm text-[#6B5F59] leading-relaxed">{disease.videoSummary}</p>
          <Button variant="primary" size="sm" onClick={() => setVideoOpen(true)}>
            <Play className="w-3.5 h-3.5" /> Watch Clinician Briefing
          </Button>
        </div>
      </section>

      {/* Tabs: Symptoms, Prevention, Treatment, Medicine Guidance */}
      <section className="space-y-6">
        <div className="flex flex-wrap gap-2">
          {(['Symptoms', 'Prevention', 'Treatment', 'Medicine Guidance'] as TabKey[]).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2.5 rounded-full text-sm font-bold transition-colors cursor-pointer ${
                activeTab === tab
                  ? 'bg-[#6B1F10] text-white'
                  : 'bg-[#FBF7F2] border border-[#E7DDD3] text-[#1E1512] hover:bg-[#EDE8DE]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="rounded-[24px] bg-white border border-[#E7DDD3] p-6 sm:p-8">
          {activeTab === 'Symptoms' ? (
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {disease.symptoms.map((sym) => (
                <li key={sym} className="flex items-start gap-3 text-sm text-[#1E1512]">
                  <ShieldAlert className="w-4 h-4 text-[#C23B2E] shrink-0 mt-0.5" />
                  <span>{sym}</span>
                </li>
              ))}
            </ul>
          ) : null}

          {activeTab === 'Prevention' ? (
            <ul className="space-y-3">
              {disease.prevention.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-[#1E1512]">
                  <CheckCircle2 className="w-4 h-4 text-[#2F7D4F] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          ) : null}

          {activeTab === 'Treatment' ? (
            <ul className="space-y-3">
              {disease.treatment.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-[#1E1512]">
                  <Stethoscope className="w-4 h-4 text-[#6B1F10] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          ) : null}

          {activeTab === 'Medicine Guidance' ? (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {disease.medicineGuidance.map((med) => (
                  <div
                    key={med.name}
                    className="rounded-[18px] bg-[#FBF7F2] border border-[#E7DDD3] p-4 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1E1512]">
                        <Pill className="w-4 h-4 text-[#6B1F10]" />
                        {med.name}
                      </span>
                      {med.rxRequired ? (
                        <span className="rounded-full bg-[#C23B2E]/15 text-[#C23B2E] px-2.5 py-0.5 text-[11px] font-bold">
                          Rx required
                        </span>
                      ) : null}
                    </div>
                    <p className="text-xs text-[#6B5F59] leading-relaxed">{med.note}</p>
                  </div>
                ))}
              </div>
              <Link to="/medicines" className="inline-block">
                <Button variant="secondary" size="sm">
                  Browse Veterinary Pharmacy
                </Button>
              </Link>
            </div>
          ) : null}
        </div>
      </section>

      {/* Stages Accordions (Initial, Medium, Final) */}
      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E1512]">
          Progression Stages &amp; What To Do
        </h2>
        <div className="space-y-3">
          {disease.stages.map((st) => {
            const isOpen = openStage === st.stage;
            return (
              <div
                key={st.stage}
                className="rounded-[22px] bg-[#FBF7F2] border border-[#E7DDD3] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenStage(st.stage)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <span className="rounded-full bg-[#6B1F10] text-white px-3 py-1 text-xs font-bold">
                      {st.stage} Stage
                    </span>
                    <span className="text-base font-bold text-[#1E1512]">{st.title}</span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-[#1E1512] transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen ? (
                  <div className="px-6 pb-6 pt-2 space-y-3 bg-white border-t border-[#E7DDD3]">
                    <p className="text-sm text-[#6B5F59]">{st.summary}</p>
                    <div className="flex flex-wrap gap-2">
                      {st.signs.map((s) => (
                        <span
                          key={s}
                          className="rounded-full bg-[#EDE8DE] px-3 py-1 text-xs font-semibold text-[#1E1512]"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                    <p className="text-sm font-bold text-[#6B1F10]">
                      Recommended Action: {st.action}
                    </p>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </section>

      {/* Image Gallery with Lightbox */}
      <section className="space-y-4">
        <h2 className="text-2xl font-extrabold text-[#1E1512]">Clinical Reference Gallery</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {disease.gallery.map((g) => (
            <button
              key={g.seed}
              type="button"
              onClick={() => setLightboxItem(g)}
              className="group rounded-[20px] bg-white border border-[#E7DDD3] p-3 text-left hover:shadow-[var(--shadow-card)] transition-shadow cursor-pointer"
            >
              <div className="relative rounded-[14px] overflow-hidden mb-2.5">
                <PetImage seed={g.seed} alt={g.caption} aspectRatio="4/3" />
                <span className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full bg-white/90 text-[#1E1512] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="w-4 h-4" />
                </span>
              </div>
              <p className="text-xs font-medium text-[#6B5F59]">{g.caption}</p>
            </button>
          ))}
        </div>
      </section>

      {/* Need Immediate Help? CTA */}
      <section className="rounded-[26px] bg-[#6B1F10] text-white p-7 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Need Immediate Help?</h2>
          <p className="text-sm text-white/85">
            If your pet shows sudden breathing difficulty, seizures, collapse, or persistent vomiting, contact our 24/7 veterinary triage line immediately.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href={BRAND_CONFIG.emergencyPhoneHref}
            className="inline-flex items-center gap-2 rounded-full bg-white text-[#1E1512] px-6 py-3 text-sm font-extrabold hover:bg-[#EDE8DE] transition-colors"
          >
            <PhoneCall className="w-4 h-4 text-[#6B1F10]" />
            {BRAND_CONFIG.emergencyPhone}
          </a>
          <Link to="/tools?tab=appointments">
            <Button variant="secondary" size="md">
              Book Clinic Exam
            </Button>
          </Link>
        </div>
      </section>

      {/* Video Player Modal */}
      <Modal
        open={videoOpen}
        onClose={() => setVideoOpen(false)}
        title={disease.videoTitle}
        maxWidthClass="max-w-2xl"
      >
        <div className="space-y-4">
          <div className="rounded-[18px] overflow-hidden border border-[#E7DDD3] bg-[#1E1512] aspect-video flex flex-col items-center justify-center text-center p-6 text-white">
            <Play className="w-12 h-12 text-[#E3A867] mb-3" />
            <p className="text-base font-bold mb-1">{disease.videoTitle}</p>
            <p className="text-xs text-white/75 max-w-md">
              YouTube clinic embed slot ready for your veterinary channel video ID. Duration: {disease.videoDuration}.
            </p>
          </div>
          <p className="text-sm text-[#6B5F59]">{disease.videoSummary}</p>
        </div>
      </Modal>

      {/* Lightbox Modal */}
      <Modal
        open={!!lightboxItem}
        onClose={() => setLightboxItem(null)}
        title="Reference View"
        maxWidthClass="max-w-xl"
      >
        {lightboxItem ? (
          <div className="space-y-3">
            <PetImage
              seed={lightboxItem.seed}
              alt={lightboxItem.caption}
              aspectRatio="4/3"
              className="rounded-[18px]"
            />
            <p className="text-sm font-medium text-[#1E1512]">{lightboxItem.caption}</p>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}
