import baku1 from "../assets/bakuApartment1.jpg";
import bali1 from "../assets/bright-apartment-with-city-view.jpg";

import londonLiving from "../assets/bright-london-flat-living-room.jpg";
import whiteBedroom from "../assets/clean-white-apartment-bedroom.jpg";
import colorfulLondon from "../assets/colorful-london-bedroom.jpg";
import cozyWood from "../assets/cozy-apartment-with-wooden-floors.jpg";
import londonStudio from "../assets/london-studio-apartment-minimalist.jpg";
import seoulHotel from "../assets/luxury-hotel-seoul.png";
import minimalNatural from "../assets/minimalist-bedroom-natural-light.png";
import warmGuesthouse from "../assets/modern-guesthouse-interior-with-warm-lighting.jpg";
import modernLondonWhite from "../assets/modern-london-apartment-white-interior.jpg";
import spaciousLoft from "../assets/spacious-london-loft.jpg";
import koreanRoom from "../assets/traditional-korean-room-with-modern-amenities.jpg";

// 1) PROPERTIES (expanded)
export const properties = [
  {
    id: 1,
    title: "Cozy Apartment in Baku",
    location: "Baku, Azerbaijan",
    description: "A comfortable and modern apartment located in the heart of Baku.",
    pricePerNight: 75,
    imageUrl: baku1,
    images: [baku1, cozyWood, whiteBedroom],
    rating: 4.7,
  },
  {
    id: 2,
    title: "Beachfront Villa in Bali",
    location: "Bali, Indonesia",
    description: "A luxurious villa with stunning ocean views and private beach access.",
    pricePerNight: 250,
    imageUrl: bali1,
    images: [bali1, warmGuesthouse, minimalNatural],
    rating: 4.8,
  },
  {
    id: 3,
    title: "Bright London Flat",
    location: "London, UK",
    description: "Sunny living room, walkable area, perfect for a weekend.",
    pricePerNight: 160,
    imageUrl: londonLiving,
    images: [londonLiving, modernLondonWhite, spaciousLoft],
    rating: 4.5,
  },
  {
    id: 4,
    title: "Clean White Bedroom Suite",
    location: "London, UK",
    description: "Minimal and calm bedroom suite for deep rest and focus.",
    pricePerNight: 140,
    imageUrl: whiteBedroom,
    images: [whiteBedroom, modernLondonWhite, londonStudio],
    rating: 4.4,
  },
  {
    id: 5,
    title: "Colorful London Bedroom",
    location: "London, UK",
    description: "Bold design, comfy bed, great vibe near cafes.",
    pricePerNight: 155,
    imageUrl: colorfulLondon,
    images: [colorfulLondon, londonLiving, spaciousLoft],
    rating: 4.3,
  },
  {
    id: 6,
    title: "Cozy Apartment With Wooden Floors",
    location: "Baku, Azerbaijan",
    description: "Warm lighting, wooden floors, cozy nights guaranteed.",
    pricePerNight: 85,
    imageUrl: cozyWood,
    images: [cozyWood, baku1, whiteBedroom],
    rating: 4.6,
  },
  {
    id: 7,
    title: "Minimalist London Studio",
    location: "London, UK",
    description: "Simple studio, clean layout, easy commute.",
    pricePerNight: 130,
    imageUrl: londonStudio,
    images: [londonStudio, modernLondonWhite, londonLiving],
    rating: 4.2,
  },
  {
    id: 8,
    title: "Luxury Hotel in Seoul",
    location: "Seoul, South Korea",
    description: "Hotel-style comfort with premium amenities and service.",
    pricePerNight: 220,
    imageUrl: seoulHotel,
    images: [seoulHotel, koreanRoom, minimalNatural],
    rating: 4.7,
  },
  {
    id: 9,
    title: "Minimal Natural Light Bedroom",
    location: "Berlin, Germany",
    description: "Natural light + minimalist design = perfect calm space.",
    pricePerNight: 120,
    imageUrl: minimalNatural,
    images: [minimalNatural, whiteBedroom, warmGuesthouse],
    rating: 4.4,
  },
  {
    id: 10,
    title: "Modern Guesthouse With Warm Lighting",
    location: "Kyoto, Japan",
    description: "Warm interior, modern comfort, peaceful neighborhood.",
    pricePerNight: 190,
    imageUrl: warmGuesthouse,
    images: [warmGuesthouse, koreanRoom, minimalNatural],
    rating: 4.6,
  },
  {
    id: 11,
    title: "Modern London White Interior",
    location: "London, UK",
    description: "Bright white interior, modern finishes, premium feel.",
    pricePerNight: 175,
    imageUrl: modernLondonWhite,
    images: [modernLondonWhite, londonLiving, whiteBedroom],
    rating: 4.5,
  },
  {
    id: 12,
    title: "Spacious London Loft",
    location: "London, UK",
    description: "Loft space with open layout — great for longer stays.",
    pricePerNight: 210,
    imageUrl: spaciousLoft,
    images: [spaciousLoft, londonLiving, modernLondonWhite],
    rating: 4.6,
  },
  {
    id: 13,
    title: "Traditional Korean Room (Modern Amenities)",
    location: "Busan, South Korea",
    description: "Traditional style with modern comfort and convenience.",
    pricePerNight: 150,
    imageUrl: koreanRoom,
    images: [koreanRoom, seoulHotel, minimalNatural],
    rating: 4.5,
  },
];

// 2) USERS (minimal)
export const users = [
  {
    id: 1,
    name: "Khazar Khalilov",
    email: "khazar@example.com",
    wishlistPropertyIds: [1, 12],
  },
  {
    id: 2,
    name: "Demo User",
    email: "demo@example.com",
    wishlistPropertyIds: [2, 8],
  },
];

// 3) BOOKINGS (minimal)
export const bookings = [
  {
    id: 101,
    propertyId: 1,
    userId: 1,
    startDate: "2025-12-26",
    endDate: "2025-12-29",
    guests: { adults: 2, children: 0, infants: 0, pets: 0 },
    totalPrice: 290,
    status: "upcoming",
    createdAt: "2025-12-15",
  },
  {
    id: 102,
    propertyId: 2,
    userId: 2,
    startDate: "2025-11-05",
    endDate: "2025-11-10",
    guests: { adults: 2, children: 1, infants: 0, pets: 0 },
    totalPrice: 1400,
    status: "completed",
    createdAt: "2025-10-01",
  },
];

// 4) REVIEWS (minimal)
export const reviews = [
  {
    id: 5001,
    propertyId: 1,
    userId: 2,
    rating: 5,
    comment: "Great location and very clean. Would stay again!",
    createdAt: "2025-11-02",
  },
  {
    id: 5002,
    propertyId: 2,
    userId: 1,
    rating: 4,
    comment: "Amazing views, a bit pricey but worth it.",
    createdAt: "2025-11-12",
  },
];

// 5) SAVED SEARCHES (minimal)
export const savedSearches = [
  {
    id: 9001,
    userId: 1,
    name: "Weekend in Baku",
    location: "Baku, Azerbaijan",
    dateRange: { startDate: "2026-01-10", endDate: "2026-01-12" },
    guests: { adults: 2, children: 0, infants: 0, pets: 0 },
    createdAt: "2025-12-15",
  },
];
