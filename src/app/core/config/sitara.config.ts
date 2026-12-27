// ============================================================
// SITARA RESTAURANT CONFIGURATION
// ⚠️  VERIFY ALL DETAILS BEFORE PRODUCTION PUBLICATION
// ============================================================

export interface RestaurantConfig {
  name: string;
  tagline: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  phone: string;
  email?: string;
  lunchHours: string;
  dinnerHours: string;
  cuisineDescription: string;
  priceRange: string;  // Reported from review sources — verify before publishing
  directionsUrl: string;
  googleMapsEmbedUrl: string;
  socialLinks: {
    instagram?: string;
    facebook?: string;
    google?: string;
  };
  features: RestaurantFeature[];
}

export interface RestaurantFeature {
  id: string;
  label: string;
  description: string;
  icon: string;
  enabled: boolean;  // Set false if unconfirmed
}

// ⚠️ UNVERIFIED — Confirm all details with the restaurant before publication.
export const SITARA_CONFIG: RestaurantConfig = {
  name: 'Sitara Multi Cuisine Restaurant',
  tagline: 'Expect The Best Ambience',
  address: 'Jawaharlal Nehru Road, Venkateswara Nagar',
  city: 'Rajamahendravaram (Rajahmundry)',
  state: 'Andhra Pradesh',
  pincode: '533103',
  phone: '+91 63095 36669',
  lunchHours: '11:30 AM – 3:30 PM',
  dinnerHours: '6:30 PM – 10:20 PM',
  cuisineDescription: 'Indian, Chinese, Mughlai, Tandoori, Continental',
  priceRange: '₹200–₹400 per person (approx.)',  // Source: review listings
  directionsUrl: 'https://www.google.com/maps/search/?api=1&query=Sitara+Multi+Cuisine+Restaurant,+Jawaharlal+Nehru+Rd,+Venkateswara+Nagar,+Rajamahendravaram,+Andhra+Pradesh+533103',
  googleMapsEmbedUrl: 'https://maps.google.com/maps?q=Sitara+Multi+Cuisine+Restaurant,+Jawaharlal+Nehru+Rd,+Venkateswara+Nagar,+Rajamahendravaram,+Andhra+Pradesh+533103&t=&z=17&ie=UTF8&iwloc=B&output=embed',
  socialLinks: {
    facebook: 'https://www.facebook.com',
    google: 'https://g.page/sitara-restaurant-rajahmundry',
  },
  features: [
    {
      id: 'dine-in',
      label: 'Dine-In',
      description: 'Elegant table service in a classy, comfortable atmosphere',
      icon: 'utensils',
      enabled: true,
    },
    {
      id: 'family-dining',
      label: 'Family Dining',
      description: 'Spacious seating designed for families and groups',
      icon: 'users',
      enabled: true,
    },
    {
      id: 'outdoor-seating',
      label: 'Outdoor Seating',
      description: 'Relax under the open sky in our garden seating area',
      icon: 'sun',
      enabled: true,  // ⚠️ Confirm current availability with restaurant
    },
    {
      id: 'takeaway',
      label: 'Takeaway',
      description: 'Enjoy Sitara flavours at the comfort of your home',
      icon: 'package',
      enabled: true,
    },
    {
      id: 'delivery',
      label: 'Delivery',
      description: 'Hot, fresh meals delivered to your doorstep',
      icon: 'truck',
      enabled: true,
    },
    {
      id: 'live-music',
      label: 'Live Music',
      description: 'Selected evenings featuring live musical performances',
      icon: 'music',
      enabled: true,  // ⚠️ Confirm schedule with restaurant
    },
  ],
};
