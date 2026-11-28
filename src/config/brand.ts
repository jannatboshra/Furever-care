export const BRAND_CONFIG = {
  name: 'Happy Tails',
  tagline: 'Where Healthy Pets Come First',
  phone: '+1 (800) 555-0194',
  phoneHref: 'tel:+18005550194',
  emergencyPhone: '+1 (800) 555-0911',
  emergencyPhoneHref: 'tel:+18005550911',
  email: 'care@happytails.vet',
  hours: 'Mon – Sun: 8:00 AM – 9:00 PM · 24/7 Emergency',
  address: '412 Meadowbrook Ave, Suite 100, Portland, OR',
  freeShippingThreshold: 65,
  flatShippingFee: 6.95,
  currencySymbol: '$',
  promoCodes: {
    PAWS10: 0.1,
    HAPPY15: 0.15,
  } as Record<string, number>,
};
