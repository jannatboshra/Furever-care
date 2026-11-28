export const HERO_DATA = {
  headline: 'Where Healthy Pets Come First',
  description:
    'Thoughtful veterinary care, curated daily essentials, and gentle wellness routines designed around every wag, purr, and chirp.',
  ctaLabel: 'More About Clinic',
  decorativeWord: 'small paws',
  heroImageSrc: '/src/assets/images/hero_happy_dog_1795852355009.jpg',
  videoCard: {
    title: 'Your Partner in Pet Health',
    subtitle: '2 min clinic tour · Meet our vets',
    duration: '2:14',
    modalDescription:
      'Step inside Happy Tails Clinic: calm separate dog and cat waiting lounges, fear-free exam rooms, digital diagnostics, and a licensed veterinary pharmacy under one warm roof.',
  },
};

export const TALL_SERVICES = [
  {
    id: 'srv-diagnostics',
    tag: 'Modern Diagnostics',
    title: 'Gentle, Same-Day Clarity',
    description:
      'Digital X-rays, ultrasound, and in-house blood panels deliver answers in minutes—keeping nervous pets comfortable by your side.',
    imageSeed: 'srv-diag',
    imageSrc: '/src/assets/images/service_diagnostics_1795852355722.jpg',
    href: '/tools?tab=appointments',
  },
  {
    id: 'srv-preventive',
    tag: 'Preventive Medicine',
    title: 'Tailored Vaccine & Nutrition Plans',
    description:
      'Proactive screenings, age-specific immunization calendars, and custom supplement plans built to add healthy, joyful years.',
    imageSeed: 'srv-prev',
    imageSrc: '/src/assets/images/service_preventive_1795852356106.jpg',
    href: '/tools?tab=vaccinations',
  },
  {
    id: 'srv-trusted-vets',
    tag: 'Trusted Veterinarians',
    title: 'Fear-Free Certified Clinicians',
    description:
      'Experienced general practitioners, feline specialists, and exotic pet vets who take the time to listen without rushing.',
    imageSeed: 'srv-vets',
    imageSrc: '/src/assets/images/guide_canine_care_1795852357204.jpg',
    href: '/guides',
  },
];

export const FLOATING_SERVICE_PILLS = [
  { label: 'Pet Wellness', rotate: '-6deg' },
  { label: 'Animal Care', rotate: '4deg' },
  { label: 'Diagnostic Testing', rotate: '-3deg' },
  { label: 'Pet Checkups', rotate: '5deg' },
];

export const EXPANDABLE_SERVICES = [
  {
    id: 'vaccinations',
    title: 'Core & Lifestyle Vaccinations',
    short: 'Personalized puppy, kitten, and adult immunization schedules with automated SMS & email reminders.',
    details:
      'Our veterinarians tailor every vaccine plan to your pet’s real lifestyle—whether they hike trails, visit groomers, or lounge indoors. Each visit includes a full nose-to-tail exam, gentle distraction treats, and instant syncing to your online Vaccination Calendar.',
  },
  {
    id: 'dental',
    title: 'Ultrasonic Dental Care',
    short: 'Digital dental X-rays, gentle ultrasonic scaling, and enamel polishing for fresh breath and pain-free chewing.',
    details:
      'Over 70% of adult pets experience hidden gum inflammation beneath the surface. We use warm heated mats, continuous vital monitoring, and full-mouth dental radiographs to protect kidneys, hearts, and comfortable eating.',
  },
  {
    id: 'pharmacy',
    title: 'Licensed Veterinary Pharmacy',
    short: 'Verified prescription refills, joint chews, probiotics, and species-safe vitamins ready for pickup or delivery.',
    details:
      'Every medicine in our pharmacy is sourced directly from veterinary manufacturers with temperature-controlled storage. Upload your clinic prescription cleanly at checkout or request automatic monthly parasite reminders.',
  },
  {
    id: 'exotics',
    title: 'Small Mammal, Avian & Tortoise Care',
    short: 'Dedicated care for rabbits, guinea pigs, parrots, and shelled companions by exotic-trained doctors.',
    details:
      'Quiet separate wards away from barking dogs keep rabbits, birds, and reptiles calm during beak trims, GI motility checks, and habitat nutrition consultations.',
  },
];

export const TESTIMONIALS = [
  {
    id: 't1',
    name: 'Hannah Brooks',
    petLabel: 'Dog Mom to Barnaby (Golden Retriever)',
    rating: 5,
    quote:
      'Barnaby actually pulls us toward the Happy Tails front door. Their vaccination reminders caught his annual Lepto booster right on schedule, and the puppy starter combo saved us hours of guesswork.',
    avatarSeed: 'avatar-hannah',
  },
  {
    id: 't2',
    name: 'Marcus Delgado',
    petLabel: 'Cat Dad to Miso (British Shorthair)',
    rating: 5,
    quote:
      'The separate quiet cat exam room made all the difference for Miso. Dr. Vance walked us through his kidney panel and recommended the ceramic water fountain—he drinks twice as much now.',
    avatarSeed: 'avatar-marcus',
  },
  {
    id: 't3',
    name: 'Priya Nair',
    petLabel: 'Bunny & Tortoise Parent (Clover & Sheldon)',
    rating: 5,
    quote:
      'Finding one trusted place that carries safe willow chews for Clover, Calcium + D3 for Sheldon, and tracks both of their weights in one dashboard has been a lifesaver.',
    avatarSeed: 'avatar-priya',
  },
];
