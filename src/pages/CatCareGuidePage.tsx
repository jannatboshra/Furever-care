import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CalendarHeart,
  Cat,
  Check,
  HeartPulse,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { ProductCard } from '../components/store/ProductCard';
import { Button } from '../components/ui/Button';
import { PageSkeleton } from '../components/ui/Feedback';
import { PetImage } from '../components/ui/PetImage';
import { getCatCareGuide } from '../services/catalogService';
import { Product } from '../types';

export default function CatCareGuidePage() {
  const [data, setData] = useState<Awaited<ReturnType<typeof getCatCareGuide>> | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    getCatCareGuide().then((res) => {
      if (active) {
        setData(res);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  if (loading || !data) return <PageSkeleton />;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      {/* Hero */}
      <section className="rounded-[28px] bg-[#EDE8DE] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-center space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold text-[#6B1F10] w-fit">
            <Cat className="w-4 h-4" />
            Feline Wellness Handbook
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#1E1512] leading-tight">
            {data.heroTitle}
          </h1>
          <p className="text-base text-[#6B5F59] leading-relaxed">{data.heroSubtitle}</p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link to="/tools?tab=vaccinations">
              <Button variant="primary">Track Cat Vaccines</Button>
            </Link>
            <Link to="/guides/diseases/feline-upper-respiratory">
              <Button variant="white">Feline Respiratory Guide</Button>
            </Link>
          </div>
        </div>
        <div className="lg:col-span-6">
          <PetImage
            seed="cat-care-hero"
            src={data.heroImageSrc}
            alt="Serene British Shorthair cat resting on linen cushion"
            aspectRatio="16/9"
            className="h-full"
            priority
          />
        </div>
      </section>

      {/* Gender Traits & Behavior */}
      <section className="space-y-6">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#6B1F10] mb-1">
            Behavior &amp; Personality
          </p>
          <h2 className="text-3xl font-extrabold text-[#1E1512]">
            Understanding Female &amp; Male Cat Traits
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {data.genderTraits.map((g) => (
            <div
              key={g.title}
              className="rounded-[24px] bg-[#FBF7F2] border border-[#E7DDD3] p-6 sm:p-7 space-y-4"
            >
              <div>
                <h3 className="text-xl font-extrabold text-[#1E1512]">{g.title}</h3>
                <p className="text-xs font-semibold text-[#6B1F10] mt-0.5">{g.subtitle}</p>
              </div>
              <ul className="space-y-2.5 text-sm text-[#1E1512]">
                {g.traits.map((trait) => (
                  <li key={trait} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#2F7D4F] shrink-0 mt-0.5" />
                    <span>{trait}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Nutrition by Life Stage */}
      <section className="space-y-6">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#6B1F10] mb-1">
            Life-Stage Diet
          </p>
          <h2 className="text-3xl font-extrabold text-[#1E1512]">
            Nutrition From Newborn to Adult
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {data.lifeStageNutrition.map((stage) => (
            <div
              key={stage.stage}
              className="rounded-[24px] bg-white border border-[#E7DDD3] p-6 space-y-4 flex flex-col"
            >
              <div>
                <span className="inline-block rounded-full bg-[#EDE8DE] px-3 py-1 text-xs font-bold text-[#6B1F10] mb-2">
                  {stage.stage}
                </span>
                <p className="text-sm font-semibold text-[#1E1512] leading-relaxed">
                  {stage.summary}
                </p>
              </div>
              <p className="text-xs font-bold text-[#6B5F59] tabular-nums">
                Target Energy: {stage.calories}
              </p>
              <ul className="space-y-2 text-xs text-[#6B5F59] pt-2 border-t border-[#E7DDD3] flex-1">
                {stage.tips.map((t) => (
                  <li key={t} className="flex items-start gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-[#6B1F10] shrink-0 mt-0.5" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Common Health Issues */}
      <section className="space-y-6">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#6B1F10] mb-1">
            Early Prevention
          </p>
          <h2 className="text-3xl font-extrabold text-[#1E1512]">
            Common Feline Health Issues
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {data.commonHealthIssues.map((issue) => (
            <div
              key={issue.title}
              className="rounded-[24px] bg-[#FBF7F2] border border-[#E7DDD3] p-6 space-y-3"
            >
              <div className="flex items-center gap-2 text-xs font-bold text-[#C23B2E]">
                <ShieldAlert className="w-4 h-4 shrink-0" />
                {issue.severity}
              </div>
              <h3 className="text-lg font-extrabold text-[#1E1512]">{issue.title}</h3>
              <p className="text-sm text-[#6B5F59] leading-relaxed">{issue.description}</p>
              <p className="text-xs font-semibold text-[#1E1512] pt-2 border-t border-[#E7DDD3]">
                Care Tip: {issue.careTip}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Daily Care Tips */}
      <section className="rounded-[28px] bg-[#EDE8DE] p-7 sm:p-10 space-y-6">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E1512]">
          Daily Feline Care Habits
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {data.dailyCareTips.map((tip, idx) => (
            <div key={tip.title} className="rounded-[20px] bg-white border border-[#E7DDD3] p-5 space-y-2">
              <span className="text-xs font-extrabold text-[#6B1F10] tabular-nums">
                0{idx + 1}.
              </span>
              <h3 className="text-base font-bold text-[#1E1512]">{tip.title}</h3>
              <p className="text-xs text-[#6B5F59] leading-relaxed">{tip.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Shop Premium Cat Essentials Row */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#6B1F10] mb-1">
              Vet-Selected Feline Picks
            </p>
            <h2 className="text-3xl font-extrabold text-[#1E1512]">
              Shop Premium Cat Food &amp; Care Essentials
            </h2>
          </div>
          <Link to="/accessories">
            <Button variant="secondary" size="sm">
              Browse All Cat Items
            </Button>
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.recommendedProducts.slice(0, 6).map((prod: Product) => (
            <ProductCard key={prod.id} product={prod} />
          ))}
        </div>
      </section>

      {/* Interactive Tools CTA */}
      <section className="rounded-[28px] bg-[#6B1F10] text-white p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#E3A867]">
            <HeartPulse className="w-4 h-4" />
            Interactive Pet Health Tools
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Log Your Cat’s Weight, Vaccines &amp; Vet Visits
          </h2>
          <p className="text-sm text-white/85">
            Track subtle weight shifts early—our monthly vaccination calendar and weight chart keep your cat’s records organized in one calm place.
          </p>
        </div>
        <Link to="/tools">
          <Button variant="white" size="lg">
            <CalendarHeart className="w-4 h-4 text-[#6B1F10]" />
            Open Pet Health Tools
            <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>
      </section>
    </div>
  );
}
