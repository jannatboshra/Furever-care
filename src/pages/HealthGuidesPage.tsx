import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Cat, Search, ShieldAlert } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { EmptyState, PageSkeleton } from '../components/ui/Feedback';
import { PetImage } from '../components/ui/PetImage';
import { ALL_PET_TYPES } from '../data/accessories';
import { getDiseases } from '../services/catalogService';
import { DiseaseGuide, PetType } from '../types';

export default function HealthGuidesPage() {
  const [diseases, setDiseases] = useState<DiseaseGuide[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [speciesFilter, setSpeciesFilter] = useState<'All' | PetType>('All');

  useEffect(() => {
    let active = true;
    getDiseases().then((data) => {
      if (active) {
        setDiseases(data);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return diseases.filter((d) => {
      if (speciesFilter !== 'All' && !d.species.includes(speciesFilter)) return false;
      if (
        q &&
        !d.name.toLowerCase().includes(q) &&
        !d.summary.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [diseases, speciesFilter, searchQuery]);

  if (loading) return <PageSkeleton />;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header + Featured Cat Care Guide Banner */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 rounded-[28px] bg-[#EDE8DE] p-8 sm:p-10 flex flex-col justify-between gap-6">
          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#6B1F10]">
              Veterinary Library
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1E1512]">
              Pet Care &amp; Disease Guides
            </h1>
            <p className="text-sm sm:text-base text-[#6B5F59] leading-relaxed">
              Clear, veterinarian-reviewed symptom breakdowns, stage timelines, and preventive routines so you can spot subtle warning signs early.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/guides/diseases/canine-distemper">
              <Button variant="primary">
                Read Canine Distemper Guide <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link to="/tools">
              <Button variant="white">Open Health Tracker</Button>
            </Link>
          </div>
        </div>

        <Link
          to="/guides/cat-care"
          className="lg:col-span-5 group rounded-[28px] bg-[#FBF7F2] border border-[#E7DDD3] overflow-hidden flex flex-col justify-between hover:shadow-[var(--shadow-card)] transition-shadow"
        >
          <PetImage
            seed="cat-care-hero"
            src="/src/assets/images/cat_care_hero_1795852356344.jpg"
            alt="Cat Care Guide"
            aspectRatio="16/9"
          />
          <div className="p-6 flex items-center justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6B1F10] mb-1">
                <Cat className="w-4 h-4" /> Featured Species Handbook
              </span>
              <h2 className="text-xl font-extrabold text-[#1E1512]">
                The Complete Cat Care Guide
              </h2>
              <p className="text-xs text-[#6B5F59] mt-1">
                Gender traits, kitten-to-adult nutrition &amp; urinary wellness
              </p>
            </div>
            <span className="w-10 h-10 rounded-full bg-[#6B1F10] text-white flex items-center justify-center shrink-0 group-hover:translate-x-1 transition-transform">
              <ArrowRight className="w-4 h-4" />
            </span>
          </div>
        </Link>
      </div>

      {/* Search & Species Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#6B5F59] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search conditions, symptoms, species..."
            aria-label="Search disease guides"
            className="w-full rounded-full bg-[#FBF7F2] border border-[#E7DDD3] pl-11 pr-4 py-2.5 text-sm text-[#1E1512]"
          />
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {(['All', ...ALL_PET_TYPES.slice(0, 7)] as const).map((sp) => (
            <button
              key={sp}
              type="button"
              onClick={() => setSpeciesFilter(sp)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                speciesFilter === sp
                  ? 'bg-[#6B1F10] text-white'
                  : 'bg-[#FBF7F2] border border-[#E7DDD3] text-[#1E1512] hover:bg-[#EDE8DE]'
              }`}
            >
              {sp}
            </button>
          ))}
        </div>
      </div>

      {/* Disease Index Grid */}
      {filtered.length === 0 ? (
        <EmptyState
          title="No guides match your filter"
          description="Try resetting your species filter or searching another condition."
          actionLabel="Show All Guides"
          onAction={() => {
            setSpeciesFilter('All');
            setSearchQuery('');
          }}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((disease) => (
            <Link
              key={disease.slug}
              to={`/guides/diseases/${disease.slug}`}
              className="group rounded-[24px] bg-white border border-[#E7DDD3] p-5 flex flex-col hover:-translate-y-0.5 hover:shadow-[var(--shadow-card)] transition-all"
            >
              <PetImage
                seed={disease.heroImageSeed}
                src={disease.heroImageSrc}
                alt={disease.name}
                aspectRatio="16/9"
                className="rounded-[16px] mb-4"
              />
              <div className="flex items-center justify-between gap-2 text-xs mb-2">
                <span className="font-semibold text-[#6B5F59]">
                  {disease.species.join(', ')}
                </span>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-bold ${
                    disease.severity === 'High Urgency'
                      ? 'bg-[#C23B2E]/12 text-[#C23B2E]'
                      : 'bg-[#C98A1B]/15 text-[#9A670E]'
                  }`}
                >
                  <ShieldAlert className="w-3 h-3" />
                  {disease.severity}
                </span>
              </div>
              <h2 className="text-xl font-bold text-[#1E1512] group-hover:text-[#6B1F10] transition-colors mb-2">
                {disease.name}
              </h2>
              <p className="text-sm text-[#6B5F59] line-clamp-3 flex-1 mb-4">
                {disease.summary}
              </p>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6B1F10]">
                <BookOpen className="w-3.5 h-3.5" /> Read Full Condition Guide
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
