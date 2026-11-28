export type PetType =
  | 'Dogs'
  | 'Cats'
  | 'Small Mammals'
  | 'Birds'
  | 'Fish'
  | 'Reptiles'
  | 'Tortoises'
  | 'Farm Animals';

export type AccessoryCategory =
  | 'Toys'
  | 'Chewables'
  | 'Beds & Carriers'
  | 'Grooming'
  | 'Feeding'
  | 'Training Aids'
  | 'Apparel'
  | 'Health & Wellness';

export type MedicineCategory =
  | 'Vitamins'
  | 'Prescription'
  | 'Supplements'
  | 'First Aid'
  | 'Digestion'
  | 'Skin & Coat'
  | 'Behavioral Health';

export type ProductBadge = 'Bestseller' | 'New Arrival' | 'Popular';

export interface Product {
  id: string;
  slug: string;
  kind: 'accessory' | 'medicine';
  name: string;
  brand: string;
  category: AccessoryCategory | MedicineCategory;
  subcategory?: string;
  petTypes: PetType[];
  price: number;
  originalPrice?: number;
  badge?: ProductBadge;
  rating: number;
  reviewCount: number;
  imageSeed: string;
  imageSrc?: string;
  description: string;
  highlights: string[];
  rxRequired?: boolean;
  dosage?: string;
  ingredients?: string[];
  usageNotes?: string;
  inStock: boolean;
  createdAt: string;
}

export interface ComboItem {
  id: string;
  name: string;
  description: string;
  quantityLabel: string;
  imageSeed: string;
  separatePrice: number;
}

export interface ComboBundle {
  id: string;
  slug: string;
  name: string;
  petType: PetType;
  tagline: string;
  description: string;
  price: number;
  imageSeed: string;
  imageSrc?: string;
  whatsIncluded: ComboItem[];
}

export interface DiseaseStage {
  stage: 'Initial' | 'Medium' | 'Final';
  title: string;
  summary: string;
  signs: string[];
  action: string;
}

export interface DiseaseGuide {
  slug: string;
  name: string;
  species: PetType[];
  severity: 'High Urgency' | 'Moderate' | 'Manageable';
  summary: string;
  heroImageSeed: string;
  heroImageSrc?: string;
  videoTitle: string;
  videoDuration: string;
  videoSummary: string;
  symptoms: string[];
  prevention: string[];
  treatment: string[];
  medicineGuidance: {
    name: string;
    note: string;
    rxRequired: boolean;
  }[];
  stages: DiseaseStage[];
  gallery: {
    seed: string;
    caption: string;
  }[];
}

export interface PetProfile {
  id: string;
  name: string;
  species: PetType;
  breed: string;
  birthdate: string;
  weightKg: number;
  imageSeed: string;
}

export type ReminderChannel = 'Email' | 'SMS' | 'In-App';

export interface VaccinationRecord {
  id: string;
  petId: string;
  vaccineName: string;
  dueDate: string; // YYYY-MM-DD
  completed: boolean;
  note?: string;
  channels: ReminderChannel[];
}

export interface AppointmentRecord {
  id: string;
  petId: string;
  date: string; // YYYY-MM-DD
  time: string;
  type: 'Wellness Checkup' | 'Vaccination' | 'Dental Cleaning' | 'Diagnostics' | 'Follow-up';
  vetName: string;
  notes?: string;
  channels: ReminderChannel[];
}

export interface WeightEntry {
  id: string;
  petId: string;
  date: string; // YYYY-MM-DD
  weightKg: number;
  note?: string;
}

export interface ReminderPreferences {
  email: boolean;
  sms: boolean;
  inApp: boolean;
  daysBefore: number;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'overdue' | 'upcoming' | 'appointment';
  date: string;
  petId?: string;
  read: boolean;
  link: string;
}

export interface UserSession {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatarSeed: string;
}

export interface CartItem {
  id: string; // product id or combo id
  itemType: 'product' | 'combo';
  name: string;
  price: number;
  originalPrice?: number;
  quantity: number;
  imageSeed: string;
  imageSrc?: string;
  rxRequired?: boolean;
  subtitle?: string;
}

export interface PrescriptionUpload {
  fileName: string;
  fileSizeLabel: string;
  previewDataUrl?: string;
  uploadedAt: string;
  status: 'Pending verification';
}

export interface OrderRecord {
  id: string;
  orderNumber: string;
  createdAt: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  deliveryMethod: 'Standard' | 'Express' | 'Clinic Pickup';
  shippingAddress: {
    fullName: string;
    email: string;
    phone: string;
    street: string;
    city: string;
    postalCode: string;
  };
  prescription?: PrescriptionUpload;
  status: 'Confirmed' | 'Pending Rx Verification';
}
