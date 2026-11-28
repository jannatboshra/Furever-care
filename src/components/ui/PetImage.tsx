import React, { useState } from 'react';
import {
  Bone,
  Cat,
  Dog,
  Droplets,
  Feather,
  HeartPulse,
  Pill,
  Rabbit,
  ShieldPlus,
  ShoppingBag,
  Sparkles,
  Stethoscope,
  Turtle,
} from 'lucide-react';

/**
 * Swap in real photography URLs here anytime without modifying any page components.
 */
const PHOTO_OVERRIDES: Record<string, string> = {
  'hero-dog': '/src/assets/images/hero_happy_dog_1795852355009.jpg',
  'srv-diag': '/src/assets/images/service_diagnostics_1795852355722.jpg',
  'srv-prev': '/src/assets/images/service_preventive_1795852356106.jpg',
  'srv-vets': '/src/assets/images/guide_canine_care_1795852357204.jpg',
  'combo-puppy': '/src/assets/images/combo_puppy_starter_1795852355998.jpg',
  'combo-kitten': '/src/assets/images/cat_care_hero_1795852356344.jpg',
  'guide-distemper': '/src/assets/images/guide_canine_care_1795852357204.jpg',
  'guide-feline-uri': '/src/assets/images/service_diagnostics_1795852355722.jpg',
  'med-vitamins-dog': '/src/assets/images/service_preventive_1795852356106.jpg',
  'pet-golden': '/src/assets/images/hero_happy_dog_1795852355009.jpg',
  'pet-cat': '/src/assets/images/cat_care_hero_1795852356344.jpg',
};

export interface PetImageProps {
  seed: string;
  src?: string;
  alt: string;
  aspectRatio?: '1/1' | '4/3' | '3/4' | '16/9' | 'auto';
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

const ASPECT_CLASS: Record<NonNullable<PetImageProps['aspectRatio']>, string> = {
  '1/1': 'aspect-square',
  '4/3': 'aspect-[4/3]',
  '3/4': 'aspect-[3/4]',
  '16/9': 'aspect-video',
  auto: '',
};

function getVisualStyle(seed: string) {
  const s = seed.toLowerCase();
  if (s.includes('cat') || s.includes('kitten') || s.includes('feline') || s.includes('miso')) {
    return { bg: 'from-[#F7EFE6] to-[#EDE1D2]', icon: Cat, label: 'Feline Care', accent: '#8A2A14' };
  }
  if (s.includes('rabbit') || s.includes('hamster') || s.includes('willow') || s.includes('burrow')) {
    return { bg: 'from-[#F4EFE8] to-[#E6DDD0]', icon: Rabbit, label: 'Small Mammal', accent: '#6B1F10' };
  }
  if (s.includes('bird') || s.includes('avian') || s.includes('feather') || s.includes('perch')) {
    return { bg: 'from-[#FBF4E8] to-[#EEDFC6]', icon: Feather, label: 'Avian Wellness', accent: '#B45309' };
  }
  if (s.includes('tort') || s.includes('slate') || s.includes('reptile')) {
    return { bg: 'from-[#EFF3EC] to-[#DCE4D5]', icon: Turtle, label: 'Shell & Reptile', accent: '#2F7D4F' };
  }
  if (s.includes('fish') || s.includes('aqua') || s.includes('water')) {
    return { bg: 'from-[#EEF4F7] to-[#DCE8EE]', icon: Droplets, label: 'Aquatic Care', accent: '#1D5B79' };
  }
  if (s.includes('rx') || s.includes('antibiotic') || s.includes('pain') || s.includes('parasite')) {
    return { bg: 'from-[#FBF2EE] to-[#F1DFD6]', icon: ShieldPlus, label: 'Veterinary Rx', accent: '#6B1F10' };
  }
  if (s.includes('med') || s.includes('probiotic') || s.includes('chew') || s.includes('drops') || s.includes('gel')) {
    return { bg: 'from-[#FBF6EE] to-[#EFE2CE]', icon: Pill, label: 'Pharmacy', accent: '#8A2A14' };
  }
  if (s.includes('guide') || s.includes('parvo') || s.includes('vet')) {
    return { bg: 'from-[#F7EFE8] to-[#EADAD0]', icon: Stethoscope, label: 'Clinical Guide', accent: '#6B1F10' };
  }
  if (s.includes('avatar')) {
    return { bg: 'from-[#F5E8DC] to-[#E8D2BE]', icon: HeartPulse, label: 'Pet Parent', accent: '#6B1F10' };
  }
  if (s.includes('rope') || s.includes('yak') || s.includes('duck') || s.includes('bone')) {
    return { bg: 'from-[#FBF7F2] to-[#EFE5D8]', icon: Bone, label: 'Daily Essentials', accent: '#8A2A14' };
  }
  if (s.includes('dog') || s.includes('puppy') || s.includes('barnaby')) {
    return { bg: 'from-[#F9EFE6] to-[#ECD9C7]', icon: Dog, label: 'Canine Care', accent: '#6B1F10' };
  }
  return { bg: 'from-[#FBF7F2] to-[#EDE5DA]', icon: ShoppingBag, label: 'Happy Tails', accent: '#6B1F10' };
}

export function PetImage({
  seed,
  src,
  alt,
  aspectRatio = '4/3',
  className = '',
  imgClassName = '',
  priority = false,
}: PetImageProps) {
  const [errored, setErrored] = useState(false);
  const resolvedSrc = src || PHOTO_OVERRIDES[seed];
  const style = getVisualStyle(seed);
  const Icon = style.icon;

  return (
    <div
      className={`relative overflow-hidden bg-[#FBF7F2] ${ASPECT_CLASS[aspectRatio]} ${className}`}
    >
      {resolvedSrc && !errored ? (
        <img
          src={resolvedSrc}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          referrerPolicy="no-referrer"
          onError={() => setErrored(true)}
          className={`w-full h-full object-cover ${imgClassName}`}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className={`w-full h-full bg-gradient-to-br ${style.bg} flex flex-col items-center justify-center p-4 text-center select-none`}
        >
          <div className="relative flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white/85 shadow-sm border border-white/70 mb-2.5">
            <Icon className="w-8 h-8 sm:w-9 sm:h-9" style={{ color: style.accent }} strokeWidth={1.6} />
            <Sparkles
              className="w-3.5 h-3.5 absolute -top-1 -right-1 opacity-60"
              style={{ color: style.accent }}
            />
          </div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B5F59]">
            {style.label}
          </span>
        </div>
      )}
    </div>
  );
}
