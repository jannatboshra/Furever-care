import { DiseaseGuide } from '../types';

export const DISEASE_GUIDES_DATA: DiseaseGuide[] = [
  {
    slug: 'canine-distemper',
    name: 'Canine Distemper',
    species: ['Dogs'],
    severity: 'High Urgency',
    summary:
      'A contagious viral illness affecting the respiratory, gastrointestinal, and nervous systems of unvaccinated dogs and puppies. Early supportive veterinary care and strict core vaccination are vital.',
    heroImageSeed: 'guide-distemper',
    heroImageSrc: '/src/assets/images/guide_canine_care_1795852357204.jpg',
    videoTitle: 'Recognizing Early Signs of Canine Distemper & Isolation Steps',
    videoDuration: '4 min 18 sec',
    videoSummary:
      'Dr. Elena Vance walks through early fever checks, eye discharge cues, and how core DHPP vaccines protect puppies from 6 weeks onward.',
    symptoms: [
      'Watery to thick yellowish discharge from eyes and nose',
      'Persistent high fever (39.5°C / 103°F or higher) that peaks twice',
      'Dry cough, labored breathing, and loss of appetite',
      'Lethargy, vomiting, or watery diarrhea leading to dehydration',
      'Thickened, hardened footpads ("hard pad disease") in later weeks',
      'Neurological signs such as head tilting, muscle twitches, or jaw chomping',
    ],
    prevention: [
      'Follow the complete puppy DHPP vaccination series starting at 6–8 weeks, every 3–4 weeks until 16 weeks old.',
      'Keep unvaccinated puppies away from dog parks, shared water bowls, and unknown dogs until 2 weeks after their final booster.',
      'Maintain adult booster shots every 1–3 years per your veterinarian’s titer or clinic schedule.',
      'Disinfect shoes and hands after visiting shelters or wildlife areas, as raccoons and foxes can carry the virus.',
    ],
    treatment: [
      'There is no direct antiviral cure; treatment focuses on intensive supportive veterinary care.',
      'Intravenous (IV) fluids and electrolytes restore hydration and stabilize blood sugar.',
      'Broad-spectrum antibiotics prevent dangerous secondary bacterial pneumonia.',
      'Anti-nausea medication, nutritional support, and quiet isolation aid recovery.',
      'Anti-seizure therapy if neurological signs appear during hospitalization.',
    ],
    medicineGuidance: [
      {
        name: 'Clavacure Broad-Spectrum Tablets (Rx)',
        note: 'Frequently prescribed by veterinarians to prevent secondary bacterial respiratory infections during recovery.',
        rxRequired: true,
      },
      {
        name: '5-Strain Gut Balance Probiotic Sachets',
        note: 'Supports gut flora recovery alongside veterinary fluid and antibiotic care.',
        rxRequired: false,
      },
      {
        name: 'Botanical Ear & Tear-Stain Wash',
        note: 'Gently cleans crusted ocular discharge under your veterinarian’s supervision.',
        rxRequired: false,
      },
    ],
    stages: [
      {
        stage: 'Initial',
        title: 'Early Respiratory & Fever Phase (Days 3–7)',
        summary:
          'Often mistaken for a mild kennel cough or seasonal cold. Early isolation prevents household spread.',
        signs: ['Transient fever spike', 'Clear-to-cloudy eye watering', 'Decreased playfulness and mild cough'],
        action: 'Isolate from other dogs immediately and book an urgent diagnostic PCR swab with our clinic.',
      },
      {
        stage: 'Medium',
        title: 'Gastrointestinal & Systemic Phase (Weeks 1–3)',
        summary:
          'As viral load spreads to mucosal tissues, digestive upset and secondary lung infections appear.',
        signs: ['Thick nasal crusting', 'Vomiting and soft or watery stools', 'Rapid dehydration and weight drop'],
        action: 'Hospitalization for IV hydration, antiemetics, and prescribed broad-spectrum antibiotics.',
      },
      {
        stage: 'Final',
        title: 'Neurological & Footpad Phase (Weeks 3+)',
        summary:
          'In dogs where the virus crosses into the nervous system, localized muscle tremors or hyperkeratosis develop.',
        signs: ['Rhythmic limb or facial tics', 'Hardened nose leather and paw pads', 'Unsteady walking or seizures'],
        action: 'Contact our 24/7 emergency veterinary line immediately for neurological stabilization.',
      },
    ],
    gallery: [
      {
        seed: 'guide-distemper-1',
        caption: 'Gentle respiratory auscultation during an early fever exam',
      },
      {
        seed: 'guide-distemper-2',
        caption: 'Core DHPP puppy vaccination protects against distemper and parvovirus',
      },
      {
        seed: 'guide-distemper-3',
        caption: 'Quiet warm recovery ward with continuous hydration monitoring',
      },
    ],
  },
  {
    slug: 'canine-parvovirus',
    name: 'Canine Parvovirus',
    species: ['Dogs'],
    severity: 'High Urgency',
    summary:
      'A highly resilient intestinal virus affecting young puppies that causes severe dehydration and requires immediate inpatient veterinary fluid therapy.',
    heroImageSeed: 'guide-parvo',
    videoTitle: 'Parvovirus Early Warning Signs & Emergency Triage',
    videoDuration: '3 min 52 sec',
    videoSummary: 'Learn how to distinguish acute parvovirus from dietary indiscretion within the critical first 12 hours.',
    symptoms: [
      'Sudden severe lethargy and refusal to drink water',
      'Repeated projectile vomiting',
      'Foul-smelling watery or blood-tinged diarrhea',
      'Painful, tucked abdomen and rapid heart rate',
    ],
    prevention: [
      'Complete the full puppy DHPP schedule before ground contact in public parks.',
      'Clean contaminated surfaces exclusively with veterinary bleach solution (1:30 dilution).',
      'Quarantine newly adopted puppies for 10 days before introducing resident dogs.',
    ],
    treatment: [
      'Immediate inpatient IV electrolyte and glucose replacement.',
      'Targeted monoclonal antibody therapy and anti-emetics.',
      'Strict isolation nursing and gradual bland feeding once vomiting stops.',
    ],
    medicineGuidance: [
      {
        name: 'Clavacure Broad-Spectrum Tablets (Rx)',
        note: 'Administered parenterally or orally once tolerated to prevent sepsis.',
        rxRequired: true,
      },
      {
        name: 'Kaolin & Pectin Fast Tummy Rescue',
        note: 'Supportive stool binder only after cleared by an attending veterinarian.',
        rxRequired: false,
      },
    ],
    stages: [
      {
        stage: 'Initial',
        title: 'Sudden Lethargy & Appetite Loss (First 24 Hours)',
        summary: 'Puppies become unusually quiet and refuse even favorite high-value treats.',
        signs: ['Low energy', 'Warm ears or fever', 'Sudden food refusal'],
        action: 'Do not wait overnight—request a 10-minute SNAP parvo antigen test right away.',
      },
      {
        stage: 'Medium',
        title: 'Acute Vomiting & Fluid Loss (Days 2–4)',
        summary: 'Intestinal lining inflammation triggers rapid fluid and electrolyte depletion.',
        signs: ['Frequent vomiting', 'Sunken eyes and tacky gums', 'Watery diarrhea'],
        action: 'Admit for 24/7 IV hydration, warmth, and anti-nausea infusions.',
      },
      {
        stage: 'Final',
        title: 'Turnaround & Gut Recovery (Days 5–10)',
        summary: 'With timely hospital care, most puppies regain appetite around day 4–5.',
        signs: ['Interest in bland chicken/rice broth', 'Formed stools returning', 'Brighter demeanor'],
        action: 'Continue gentle probiotic support and isolate for 14 days post-recovery.',
      },
    ],
    gallery: [
      { seed: 'guide-parvo-1', caption: 'Rapid clinic antigen screening provides answers in 10 minutes' },
      { seed: 'guide-parvo-2', caption: 'Checking gum hydration and capillary refill time' },
    ],
  },
  {
    slug: 'feline-upper-respiratory',
    name: 'Feline Upper Respiratory Infection',
    species: ['Cats'],
    severity: 'Moderate',
    summary:
      'Common viral or bacterial cold-like condition in cats—often linked to feline herpesvirus or calicivirus—triggered by shelter stress or seasonal shifts.',
    heroImageSeed: 'guide-feline-uri',
    heroImageSrc: '/src/assets/images/service_diagnostics_1795852355722.jpg',
    videoTitle: 'Soothing a Congested Cat Safely at Home',
    videoDuration: '3 min 40 sec',
    videoSummary: 'Step-by-step gentle steam therapy, warming wet food to restore appetite, and knowing when congestion needs antibiotics.',
    symptoms: [
      'Repeated sneezing fits and clear or cloudy nasal discharge',
      'Squinting, watery eyes or pink conjunctivitis',
      'Reduced appetite due to blocked sense of smell',
      'Mild mouth ulcers or drooling in calicivirus cases',
    ],
    prevention: [
      'Keep core FVRCP vaccinations up to date for both indoor and outdoor cats.',
      'Minimize sudden routine stress using pheromone diffusers during moves or guests.',
      'Wash food bowls and bedding in hot water weekly.',
    ],
    treatment: [
      'Warm smelly wet foods slightly to encourage eating despite nasal stuffiness.',
      'Run a cool-mist humidifier or sit with your cat in a steamy bathroom for 10 minutes.',
      'Veterinary eye ointments or oral antibiotics if discharge turns thick yellow/green.',
    ],
    medicineGuidance: [
      {
        name: 'SereneCat Facial Pheromone Diffuser Kit',
        note: 'Lowers cortisol stress that often reactivates latent feline herpesvirus.',
        rxRequired: false,
      },
      {
        name: 'Colostrum & Reishi Immune Booster',
        note: 'Contains L-lysine and immune peptides for respiratory resilience.',
        rxRequired: false,
      },
    ],
    stages: [
      {
        stage: 'Initial',
        title: 'Clear Sneezes & Mild Squinting (Days 1–3)',
        summary: 'Early viral replication causes watery eyes and occasional sneezes.',
        signs: ['Clear nasal droplets', 'Frequent pawing at nose', 'Slightly quieter naps'],
        action: 'Increase humidity, warm wet meals, and wipe eyes gently with sterile saline.',
      },
      {
        stage: 'Medium',
        title: 'Thick Congestion & Appetite Dip (Days 4–7)',
        summary: 'Nasal congestion dulls smell, making cats reluctant to eat dry kibble.',
        signs: ['Audible snuffling', 'Refusal of dry food', 'Yellowish eye crusting'],
        action: 'Book a clinic check to rule out secondary bacterial infection or corneal ulcers.',
      },
      {
        stage: 'Final',
        title: 'Resolution & Carrier Care (Week 2+)',
        summary: 'Most mild cases resolve in 10–14 days with attentive nursing.',
        signs: ['Clear breathing', 'Normal appetite', 'Bright alert eyes'],
        action: 'Schedule FVRCP booster once fully recovered if overdue.',
      },
    ],
    gallery: [
      { seed: 'guide-furi-1', caption: 'Gentle chest auscultation ensures lungs remain clear' },
      { seed: 'guide-furi-2', caption: 'Warming fragrant pate helps congested cats keep eating' },
    ],
  },
  {
    slug: 'rabbit-gi-stasis',
    name: 'Rabbit GI Stasis',
    species: ['Small Mammals'],
    severity: 'High Urgency',
    summary:
      'A life-threatening slowdown of gut motility in rabbits caused by low hay fiber, pain, dehydration, or stress. Requires prompt veterinary intervention within 12 hours.',
    heroImageSeed: 'guide-rabbit-gi',
    videoTitle: 'Spotting Rabbit GI Stasis Before It Becomes Critical',
    videoDuration: '4 min 05 sec',
    videoSummary: 'How to monitor fecal pellet size, check ear temperature, and keep your rabbit’s gut moving with hay.',
    symptoms: [
      'No fecal pellets produced for 8–12 hours, or tiny misshapen pellets',
      'Hunched posture with teeth grinding softly (a sign of pain)',
      'Refusal of favorite leafy greens or treats',
      'Quiet, gassy belly with cold ears',
    ],
    prevention: [
      'Provide unlimited fresh Timothy or orchard grass hay (80% of daily diet).',
      'Offer fresh water in a heavy ceramic bowl rather than only a drip bottle.',
      'Brush heavily during seasonal molts to prevent fur ingestion blockages.',
    ],
    treatment: [
      'Emergency veterinary exam to rule out physical intestinal obstruction.',
      'Subcutaneous fluids, safe pain relief (meloxicam), and gut motility medication.',
      'Assisted syringe feeding with timothy recovery mash once obstruction is ruled out.',
    ],
    medicineGuidance: [
      {
        name: 'MeloxiCare Oral Suspension 1.5mg/ml (Rx)',
        note: 'Pain relief prescribed by exotic vets to break the pain-stasis cycle.',
        rxRequired: true,
      },
      {
        name: 'Slippery Elm Hairball Ease Gel',
        note: 'Supports gentle fiber transit during heavy shedding weeks.',
        rxRequired: false,
      },
    ],
    stages: [
      {
        stage: 'Initial',
        title: 'Smaller Pellets & Picky Eating (Hours 1–8)',
        summary: 'Subtle reduction in hay intake and smaller, darker droppings.',
        signs: ['Ignoring evening greens', 'Shrinking pellet size', 'Hiding in corner'],
        action: 'Offer fresh damp herbs and monitor litter box output closely.',
      },
      {
        stage: 'Medium',
        title: 'Zero Output & Abdominal Pain (Hours 8–18)',
        summary: 'Gas builds in the stomach and cecum as motility stalls.',
        signs: ['No droppings', 'Hunched belly press', 'Audible tooth grinding'],
        action: 'Seek urgent exotic vet care for fluids, analgesia, and abdominal X-rays.',
      },
      {
        stage: 'Final',
        title: 'Recovery & Motility Return (Days 2–4)',
        summary: 'Following fluids and pain control, normal golden pellets resume.',
        signs: ['Nibbling fresh hay', 'Soft normal cecotropes', 'Relaxed stretched posture'],
        action: 'Audit diet to increase hay variety and hydration.',
      },
    ],
    gallery: [
      { seed: 'guide-gi-1', caption: 'Unlimited long-strand Timothy hay is the best daily prevention' },
    ],
  },
  {
    slug: 'avian-respiratory-aspergillosis',
    name: 'Avian Respiratory Distress',
    species: ['Birds'],
    severity: 'High Urgency',
    summary:
      'Birds mask illness instinctively until breathing becomes labored. Tail-bobbing, voice changes, or fluffing at the cage bottom require immediate avian vet care.',
    heroImageSeed: 'guide-bird-resp',
    videoTitle: 'Checking for Tail-Bobbing & Safe Air Quality for Birds',
    videoDuration: '3 min 25 sec',
    videoSummary: 'Eliminating hidden household aerosols, PTFE cookware fumes, and damp seed molds.',
    symptoms: [
      'Distinct rhythmic tail-bobbing with every breath while perched',
      'Open-mouth breathing or audible clicking wheeze',
      'Fluffed feathers and sleeping on the cage floor',
      'Change in vocal pitch or sudden quietness',
    ],
    prevention: [
      'Never use non-stick PTFE/Teflon cookware, scented candles, or aerosol sprays near birds.',
      'Store seeds and pellets in airtight containers to prevent fungal spores.',
      'Provide clean daily bathing water and HEPA room air filtration.',
    ],
    treatment: [
      'Warm, oxygen-enriched avian clinic incubator stabilization.',
      'Targeted prescription oral or nebulized antifungals/antibiotics.',
      'Vitamin A nutritional correction for mucosal lining repair.',
    ],
    medicineGuidance: [
      {
        name: 'DoxyVet Oral Drops for Exotics (Rx)',
        note: 'Prescribed for bacterial avian respiratory infections like chlamydiosis.',
        rxRequired: true,
      },
      {
        name: 'Avian & Reptile Calcium + D3 Micro-Powder',
        note: 'Supports overall metabolic resilience during recovery.',
        rxRequired: false,
      },
    ],
    stages: [
      {
        stage: 'Initial',
        title: 'Subtle Quietness & Feather Fluffing',
        summary: 'Early fatigue visible only as shorter play periods.',
        signs: ['Less chatter', 'Napping with both feet down', 'Mild nostril redness'],
        action: 'Move cage to a quiet, warm (26°C) draft-free room and call an avian vet.',
      },
      {
        stage: 'Medium',
        title: 'Tail-Bobbing & Wheezing',
        summary: 'Air sacs work harder to pull oxygen through inflamed airways.',
        signs: ['Visible tail bounce', 'Clicking sounds', 'Reduced seed hulling'],
        action: 'Emergency avian consultation for gentle X-rays and oxygen support.',
      },
      {
        stage: 'Final',
        title: 'Nebulizer Recovery & Air Audit',
        summary: 'Long-term recovery pairs medication with spotless cage ventilation.',
        signs: ['Smooth silent breathing', 'Return of morning song', 'Healthy droppings'],
        action: 'Replace all porous wooden toys and review household air safety.',
      },
    ],
    gallery: [
      { seed: 'guide-bird-1', caption: 'Healthy upright posture with smooth tail alignment' },
    ],
  },
  {
    slug: 'chelonian-shell-rot',
    name: 'Tortoise Shell Rot & Metabolic Bone Care',
    species: ['Tortoises', 'Reptiles'],
    severity: 'Moderate',
    summary:
      'Bacterial or fungal pitting of the carapace caused by overly damp substrate, paired with soft-shell risks when UVB lighting or calcium D3 is insufficient.',
    heroImageSeed: 'guide-tortoise',
    videoTitle: 'Setting Up Proper Basking Dry Zones & Shell Hygiene',
    videoDuration: '4 min 10 sec',
    videoSummary: 'How to balance humidity gradients, test UVB bulb output, and spot early shell softening.',
    symptoms: [
      'Chalky white spots, flaking scutes, or foul-smelling soft pits on the plastron',
      'Spongy or flexible shell edges in young tortoises',
      'Swollen eyelids or nasal bubbles if husbandry temperatures drop too low',
    ],
    prevention: [
      'Maintain a dry basking zone (32–35°C) alongside a clean shallow soak dish.',
      'Replace linear UVB fluorescent bulbs every 6–9 months even if they still emit visible light.',
      'Dust dark leafy greens with phosphorus-free Calcium + D3 twice weekly.',
    ],
    treatment: [
      'Gentle cleansing of affected scutes with veterinary antiseptic mist and dry-docking.',
      'Topical antifungal or antibacterial cream prescribed by a reptile veterinarian.',
      'Immediate correction of enclosure substrate drainage and UVB gradient.',
    ],
    medicineGuidance: [
      {
        name: 'Sting-Free Hypochlorous Wound Spray',
        note: 'Safely flushes early surface shell crevices before dry-docking.',
        rxRequired: false,
      },
      {
        name: 'Avian & Reptile Calcium + D3 Micro-Powder',
        note: 'Essential mineral building block for dense shell keratin and bone.',
        rxRequired: false,
      },
    ],
    stages: [
      {
        stage: 'Initial',
        title: 'Chalky Scute Discoloration',
        summary: 'Early moisture trapping leaves pale spots along the underside seams.',
        signs: ['Mild dull patches', 'Slightly damp belly scutes'],
        action: 'Switch to clean dry slate basking pads and improve substrate airflow.',
      },
      {
        stage: 'Medium',
        title: 'Shallow Pitting or Soft Spots',
        summary: 'Opportunistic microbes soften superficial keratin layers.',
        signs: ['Flaking edges', 'Musty odor on plastron'],
        action: 'Veterinary debridement and targeted topical antimicrobial care.',
      },
      {
        stage: 'Final',
        title: 'Healed Keratin & UVB Renewal',
        summary: 'New healthy keratin seals beneath healed scars over subsequent growth rings.',
        signs: ['Hard dry shell', 'Bright appetite for dandelion greens'],
        action: 'Log UVB bulb replacement dates on your calendar every 6 months.',
      },
    ],
    gallery: [
      { seed: 'guide-tort-1', caption: 'Warm dry slate basking stone keeps the plastron clean and healthy' },
    ],
  },
];

export const CAT_CARE_GUIDE_DATA = {
  heroTitle: 'The Complete Cat Care Guide',
  heroSubtitle:
    'Thoughtful daily nutrition, behavior insights, and preventive wellness to help your cat thrive from tiny kittenhood to serene senior years.',
  heroImageSrc: '/src/assets/images/cat_care_hero_1795852356344.jpg',
  genderTraits: [
    {
      title: 'Female Cats (Queens)',
      subtitle: 'Independent, observant & deeply bonded',
      traits: [
        'Often selective about social circles, forming intense quiet loyalty with trusted humans.',
        'Highly territorial around litter boxes and high perches—vertical cat trees boost confidence.',
        'Spaying before 6 months prevents pyometra and cuts mammary tumor risk by over 90%.',
      ],
    },
    {
      title: 'Male Cats (Toms)',
      subtitle: 'Playful, affectionate & routine-loving',
      traits: [
        'Frequently bolder with new visitors and eager for interactive wand play and belly rubs.',
        'Higher risk of urinary crystal blockages—wet food and running water fountains are essential.',
        'Neutering prevents roaming, spraying, and stress-driven territory fights.',
      ],
    },
  ],
  lifeStageNutrition: [
    {
      stage: 'Newborn (0–4 Weeks)',
      summary: 'Nursing or kitten milk replacer (KMR) every 2–4 hours; never cow’s milk.',
      calories: '22–26 kcal per 100g body weight daily',
      tips: [
        'Keep ambient nesting warmth at 29–32°C before feeding.',
        'Stimulate gentle elimination after each meal with a warm damp cloth.',
      ],
    },
    {
      stage: 'Kitten (1–12 Months)',
      summary: 'High-protein, DHA-rich kitten wet & dry meals 3–4 times daily for rapid growth.',
      calories: '200–250 kcal/kg daily tapering at 6 months',
      tips: [
        'Ensure minimum 35% dry-matter animal protein plus essential taurine.',
        'Rotate textures (pate, shreds, soaked kibble) early to prevent adult pickiness.',
      ],
    },
    {
      stage: 'Adult (1–7+ Years)',
      summary: 'Moisture-rich measured meals twice daily to protect kidney and urinary health.',
      calories: '45–60 kcal per kg of ideal lean weight',
      tips: [
        'Combine wet food with circulating fountain water to boost daily hydration.',
        'Include fiber or slippery elm support during spring and autumn coat sheds.',
      ],
    },
  ],
  commonHealthIssues: [
    {
      title: 'Dental Disease & Gingivitis',
      severity: 'Affects 70% of cats over age 3',
      description:
        'Plaque mineralizes rapidly along upper molars, causing painful resorptive lesions even when cats keep eating quietly.',
      careTip: 'Brush gently 3x weekly with poultry-flavored feline enzyme paste and book annual dental checks.',
    },
    {
      title: 'Hairballs & Digestive Slowdown',
      severity: 'Seasonal during coat sheds',
      description:
        'Frequent grooming sends loose fur into the stomach; occasional hairballs are normal, but weekly hacking signals irritation.',
      careTip: 'Brush long-haired cats daily and offer petroleum-free slippery elm gel during shedding peaks.',
    },
    {
      title: 'Feline Lower Urinary Tract Disease (FLUTD)',
      severity: 'Urgent if straining occurs',
      description:
        'Stress and concentrated urine trigger bladder inflammation or crystals. Straining without producing urine is a life-threatening emergency.',
      careTip: 'Provide N+1 litter boxes, wet meals daily, and a quiet ceramic water fountain.',
    },
  ],
  dailyCareTips: [
    {
      title: 'The N+1 Litter Rule',
      detail: 'Keep one litter box per cat plus one extra in quiet, low-traffic spots with unscented clumping litter.',
    },
    {
      title: 'Hunt, Catch, Eat, Sleep',
      detail: 'Run a 10-minute feather wand chase right before dinner so your cat naturally transitions into grooming and restful sleep.',
    },
    {
      title: 'Whisker-Safe Wide Bowls',
      detail: 'Serve food on shallow ceramic plates rather than deep narrow bowls to prevent sensory whisker fatigue.',
    },
    {
      title: 'Micro-Checkups at Home',
      detail: 'Once a week, gently check ear cleanliness, gum pinkness, claw length, and subtle weight shifts on a baby scale.',
    },
  ],
  recommendedProductIds: ['acc-02', 'acc-09', 'acc-15', 'med-02', 'med-17', 'med-23'],
};
