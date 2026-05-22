import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

// Types
export interface Vehicle {
  id: number;
  name: string;
  subtitle: string;
  type: string; // e.g. "SUV", "Adventure Bike", etc.
  category: "Cars" | "Bikes" | "Scooters";
  image: string;
  pricePerDay: number;
  pricePerHour: number;
  minHours: number;
  features: string[];
  seats: number;
  fuel: string;
  transmission: "Automatic" | "Manual";
  location: string;
  rating: number;
  reviews: number;
  available: boolean;
  tag: string | null;
}

export interface Booking {
  id: string;
  vehicleId: number;
  vehicleName: string;
  vehicleType: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  pickupLocation: string;
  pickupDate: string;
  rentalType: "daily" | "hourly";
  duration: number; // days or hours
  priceEstimate: number;
  notes?: string;
  status: "pending" | "approved" | "completed" | "cancelled";
  createdAt: string;
}

export interface Inquiry {
  id: string;
  name: string;
  phone: string;
  email?: string;
  subject?: string;
  message: string;
  createdAt: string;
}

export interface SiteSettings {
  businessName: string;
  whatsappNumber: string;
  phoneNumber: string;
  email: string;
  address: string;
  baseDiscountPercent: number;
  defaultThemeStyle: string;
  heroHeadline: string;
  promoBannerText: string;
}

// Default Data
const DEFAULT_VEHICLES: Vehicle[] = [
  {
    id: 1,
    name: "Mahindra Thar",
    subtitle: "The Adventure King",
    type: "SUV",
    category: "Cars",
    image: "https://images.unsplash.com/photo-1626245917164-21ed200bcc72?q=80&w=1200&auto=format&fit=crop",
    pricePerDay: 3500,
    pricePerHour: 500,
    minHours: 3,
    features: ["4-Wheel Drive", "Automatic", "Diesel", "Convertible Top"],
    seats: 4,
    fuel: "Diesel",
    transmission: "Automatic",
    location: "Airport / City Centre",
    rating: 4.9,
    reviews: 124,
    available: true,
    tag: "Most Popular",
  },
  {
    id: 2,
    name: "Toyota Fortuner",
    subtitle: "Premium Comfort",
    type: "Luxury SUV",
    category: "Cars",
    image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?q=80&w=1200&auto=format&fit=crop",
    pricePerDay: 5500,
    pricePerHour: 800,
    minHours: 3,
    features: ["Leather Seats", "7 Seater", "Sunroof", "Android Auto"],
    seats: 7,
    fuel: "Diesel",
    transmission: "Automatic",
    location: "Guwahati Airport",
    rating: 5.0,
    reviews: 48,
    available: true,
    tag: "Premium",
  },
  {
    id: 3,
    name: "Hyundai Creta",
    subtitle: "City & Hills Ready",
    type: "Compact SUV",
    category: "Cars",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=1200&auto=format&fit=crop",
    pricePerDay: 2500,
    pricePerHour: 380,
    minHours: 3,
    features: ["Cruise Control", "Apple CarPlay", "Sunroof", "6 Airbags"],
    seats: 5,
    fuel: "Petrol",
    transmission: "Automatic",
    location: "GS Road / Airport",
    rating: 4.8,
    reviews: 156,
    available: true,
    tag: null,
  },
  {
    id: 4,
    name: "Maruti Ertiga",
    subtitle: "Family Workhorse",
    type: "MPV",
    category: "Cars",
    image: "https://images.unsplash.com/photo-1617531653332-bd46c16f4d68?q=80&w=1200&auto=format&fit=crop",
    pricePerDay: 1800,
    pricePerHour: 280,
    minHours: 3,
    features: ["7 Seater", "Automatic", "Petrol", "USB Charging"],
    seats: 7,
    fuel: "Petrol",
    transmission: "Automatic",
    location: "Paltan Bazar",
    rating: 4.6,
    reviews: 201,
    available: true,
    tag: "Best Value",
  },
  {
    id: 5,
    name: "Royal Enfield Himalayan",
    subtitle: "Built for Northeast",
    type: "Adventure Bike",
    category: "Bikes",
    image: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=1200&auto=format&fit=crop",
    pricePerDay: 1500,
    pricePerHour: 220,
    minHours: 3,
    features: ["411cc Engine", "Dual ABS", "Off-road Ready", "GPS Mount"],
    seats: 2,
    fuel: "Petrol",
    transmission: "Manual",
    location: "GS Road, Guwahati",
    rating: 4.9,
    reviews: 89,
    available: true,
    tag: "Most Booked",
  },
  {
    id: 6,
    name: "Royal Enfield Classic 350",
    subtitle: "Timeless Cruiser",
    type: "Cruiser",
    category: "Bikes",
    image: "https://images.unsplash.com/photo-1609630875171-b1321377ee65?q=80&w=1200&auto=format&fit=crop",
    pricePerDay: 1200,
    pricePerHour: 180,
    minHours: 3,
    features: ["349cc Engine", "Single ABS", "USB Charging", "Tripper Nav"],
    seats: 2,
    fuel: "Petrol",
    transmission: "Manual",
    location: "Six Mile / City",
    rating: 4.7,
    reviews: 143,
    available: true,
    tag: null,
  },
  {
    id: 7,
    name: "KTM Duke 390",
    subtitle: "For the Bold",
    type: "Sports Bike",
    category: "Bikes",
    image: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?q=80&w=1200&auto=format&fit=crop",
    pricePerDay: 2200,
    pricePerHour: 320,
    minHours: 3,
    features: ["373cc Engine", "Dual ABS", "TFT Display", "Quickshifter"],
    seats: 2,
    fuel: "Petrol",
    transmission: "Manual",
    location: "Six Mile, Guwahati",
    rating: 4.8,
    reviews: 67,
    available: true,
    tag: "Sporty Pick",
  },
  {
    id: 8,
    name: "Honda Activa 6G",
    subtitle: "City Essential",
    type: "Scooter",
    category: "Scooters",
    image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?q=80&w=1200&auto=format&fit=crop",
    pricePerDay: 650,
    pricePerHour: 100,
    minHours: 3,
    features: ["LED Lighting", "Combi Brake", "USB Charging", "Large Boot"],
    seats: 2,
    fuel: "Petrol",
    transmission: "Automatic",
    location: "Paltan Bazar",
    rating: 4.5,
    reviews: 312,
    available: true,
    tag: null,
  },
  {
    id: 9,
    name: "TVS Ntorq 125",
    subtitle: "Smart & Sporty",
    type: "Scooter",
    category: "Scooters",
    image: "https://images.unsplash.com/photo-1620803135739-5c325ec88c5a?q=80&w=1200&auto=format&fit=crop",
    pricePerDay: 750,
    pricePerHour: 120,
    minHours: 3,
    features: ["Bluetooth", "GPS Assist", "Race Edition", "125cc"],
    seats: 2,
    fuel: "Petrol",
    transmission: "Automatic",
    location: "GS Road Hub",
    rating: 4.6,
    reviews: 198,
    available: true,
    tag: null,
  },
];

const DEFAULT_SETTINGS: SiteSettings = {
  businessName: "AXON RIDE",
  whatsappNumber: "+919876543210",
  phoneNumber: "+919876543210",
  email: "bookings@axonride.com",
  address: "GS Road, Opposite Christian Basti, Guwahati, Assam 781005",
  baseDiscountPercent: 10,
  defaultThemeStyle: "cyberpunk",
  heroHeadline: "EXPLORE THE NORTHEAST ON YOUR OWN TERMS.",
  promoBannerText: "⚡ Flat 10% Off on Weekly Bookings! Instant Digital KYC.",
};

const DEFAULT_BOOKINGS: Booking[] = [
  {
    id: "BK-1001",
    vehicleId: 1,
    vehicleName: "Mahindra Thar",
    vehicleType: "SUV",
    customerName: "Rohan Das",
    customerPhone: "+919876543210",
    customerEmail: "rohan@gmail.com",
    pickupLocation: "Guwahati Airport (GAU)",
    pickupDate: "2026-05-24",
    rentalType: "daily",
    duration: 4,
    priceEstimate: 14000,
    notes: "Planning trip to Shillong and Cherrapunji.",
    status: "approved",
    createdAt: new Date().toISOString(),
  },
  {
    id: "BK-1002",
    vehicleId: 5,
    vehicleName: "Royal Enfield Himalayan",
    vehicleType: "Adventure Bike",
    customerName: "Ananya Baruah",
    customerPhone: "+918765432109",
    pickupLocation: "GS Road / Christian Basti",
    pickupDate: "2026-05-25",
    rentalType: "daily",
    duration: 7,
    priceEstimate: 10500,
    notes: "Tawang road trip. Need luggage carriers.",
    status: "pending",
    createdAt: new Date().toISOString(),
  },
];

// Helper functions for Local Storage
const getStorageItem = <T>(key: string, defaultValue: T): T => {
  if (typeof window === "undefined") return defaultValue;
  try {
    const item = window.localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error(`Error reading key ${key} from localStorage:`, error);
    return defaultValue;
  }
};

const setStorageItem = <T>(key: string, value: T): void => {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Error writing key ${key} to localStorage:`, error);
  }
};

// Database Initializer (client-side only)
export const initLocalDb = () => {
  if (typeof window === "undefined") return;
  if (!window.localStorage.getItem("axon_vehicles")) {
    setStorageItem("axon_vehicles", DEFAULT_VEHICLES);
  }
  if (!window.localStorage.getItem("axon_settings")) {
    setStorageItem("axon_settings", DEFAULT_SETTINGS);
  }
  if (!window.localStorage.getItem("axon_bookings")) {
    setStorageItem("axon_bookings", DEFAULT_BOOKINGS);
  }
  if (!window.localStorage.getItem("axon_inquiries")) {
    setStorageItem("axon_inquiries", []);
  }
};

// TanStack Query Hooks
export const useVehicles = () => {
  return useQuery<Vehicle[]>({
    queryKey: ["vehicles"],
    queryFn: () => {
      initLocalDb();
      return getStorageItem<Vehicle[]>("axon_vehicles", DEFAULT_VEHICLES);
    },
  });
};

export const useAddVehicle = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (newVehicle: Omit<Vehicle, "id" | "rating" | "reviews">) => {
      initLocalDb();
      const current = getStorageItem<Vehicle[]>("axon_vehicles", DEFAULT_VEHICLES);
      const nextId = current.length > 0 ? Math.max(...current.map((v) => v.id)) + 1 : 1;
      const created: Vehicle = {
        ...newVehicle,
        id: nextId,
        rating: 5.0,
        reviews: 1,
      };
      const updated = [...current, created];
      setStorageItem("axon_vehicles", updated);
      return created;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["vehicles"] });
    },
  });
};

export const useUpdateVehicle = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (updatedVehicle: Vehicle) => {
      initLocalDb();
      const current = getStorageItem<Vehicle[]>("axon_vehicles", DEFAULT_VEHICLES);
      const updated = current.map((v) => (v.id === updatedVehicle.id ? updatedVehicle : v));
      setStorageItem("axon_vehicles", updated);
      return updatedVehicle;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["vehicles"] });
    },
  });
};

export const useDeleteVehicle = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      initLocalDb();
      const current = getStorageItem<Vehicle[]>("axon_vehicles", DEFAULT_VEHICLES);
      const updated = current.filter((v) => v.id !== id);
      setStorageItem("axon_vehicles", updated);
      return id;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["vehicles"] });
    },
  });
};

export const useBookings = () => {
  return useQuery<Booking[]>({
    queryKey: ["bookings"],
    queryFn: () => {
      initLocalDb();
      return getStorageItem<Booking[]>("axon_bookings", DEFAULT_BOOKINGS);
    },
  });
};

export const useCreateBooking = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (newBooking: Omit<Booking, "id" | "status" | "createdAt">) => {
      initLocalDb();
      const current = getStorageItem<Booking[]>("axon_bookings", DEFAULT_BOOKINGS);
      const randomSuffix = Math.floor(1000 + Math.random() * 9000);
      const created: Booking = {
        ...newBooking,
        id: `BK-${randomSuffix}`,
        status: "pending",
        createdAt: new Date().toISOString(),
      };
      const updated = [created, ...current];
      setStorageItem("axon_bookings", updated);
      return created;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bookings"] });
    },
  });
};

export const useUpdateBooking = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, status }: { id: string; status: Booking["status"] }) => {
      initLocalDb();
      const current = getStorageItem<Booking[]>("axon_bookings", DEFAULT_BOOKINGS);
      const updated = current.map((b) => (b.id === id ? { ...b, status } : b));
      setStorageItem("axon_bookings", updated);
      return { id, status };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bookings"] });
    },
  });
};

export const useInquiries = () => {
  return useQuery<Inquiry[]>({
    queryKey: ["inquiries"],
    queryFn: () => {
      initLocalDb();
      return getStorageItem<Inquiry[]>("axon_inquiries", []);
    },
  });
};

export const useCreateInquiry = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (newInquiry: Omit<Inquiry, "id" | "createdAt">) => {
      initLocalDb();
      const current = getStorageItem<Inquiry[]>("axon_inquiries", []);
      const randomSuffix = Math.floor(1000 + Math.random() * 9000);
      const created: Inquiry = {
        ...newInquiry,
        id: `INQ-${randomSuffix}`,
        createdAt: new Date().toISOString(),
      };
      const updated = [created, ...current];
      setStorageItem("axon_inquiries", updated);
      return created;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["inquiries"] });
    },
  });
};

export const useSettings = () => {
  return useQuery<SiteSettings>({
    queryKey: ["settings"],
    queryFn: () => {
      initLocalDb();
      return getStorageItem<SiteSettings>("axon_settings", DEFAULT_SETTINGS);
    },
  });
};

export const useUpdateSettings = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (updatedSettings: SiteSettings) => {
      initLocalDb();
      setStorageItem("axon_settings", updatedSettings);
      return updatedSettings;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["settings"] });
    },
  });
};
