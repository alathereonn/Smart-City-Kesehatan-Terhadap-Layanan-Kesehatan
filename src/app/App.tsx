import { useEffect, useMemo, useRef, useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line,
} from "recharts";
import {
  Search, Bell, Settings, LogIn, LayoutDashboard, Users, MapPin,
  Stethoscope, ChevronDown, TrendingUp, TrendingDown, Bed, ShieldCheck,
  ChevronLeft, ChevronRight, Activity, Building2, AlertTriangle, Globe, Lock,
  Video, Clock, Navigation, Star, Filter, Phone, Calendar, Wifi, WifiOff,
  CheckCircle2, XCircle, AlertCircle, ArrowUpRight, HeartPulse, Microscope,
  Pill, Syringe, Baby, Bone, ExternalLink, Route, X,
} from "lucide-react";

// â”€â”€â”€ Shared font style â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const FONT = "'Plus Jakarta Sans', sans-serif";
const MONO = "'DM Mono', monospace";

// â”€â”€â”€ Facility Data â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
type Facility = {
  id: number; name: string; type: string; bor: number;
  sisaKapasitas: number; totalBed: number;
  antrean: "Aktif" | "Non-Aktif"; silo: "Terintegrasi" | "Parsial" | "Silo";
  kecamatan: string;
};

const facilities: Facility[] = [
  { id: 1, name: "RSUD dr. Kanujoso Djatiwibowo", type: "RSUD", bor: 87, sisaKapasitas: 18, totalBed: 149, antrean: "Aktif", silo: "Terintegrasi", kecamatan: "Balikpapan Utara" },
  { id: 2, name: "RS Hermina Balikpapan", type: "RS Swasta", bor: 72, sisaKapasitas: 42, totalBed: 150, antrean: "Aktif", silo: "Parsial", kecamatan: "Balikpapan Selatan" },
  { id: 3, name: "RS Pertamina Balikpapan", type: "RS Khusus", bor: 65, sisaKapasitas: 61, totalBed: 175, antrean: "Aktif", silo: "Terintegrasi", kecamatan: "Balikpapan Barat" },
  { id: 4, name: "RS Restu Ibu", type: "RS Swasta", bor: 91, sisaKapasitas: 9, totalBed: 100, antrean: "Non-Aktif", silo: "Silo", kecamatan: "Balikpapan Tengah" },
  { id: 5, name: "Puskesmas Karang Joang", type: "Puskesmas", bor: 45, sisaKapasitas: 22, totalBed: 40, antrean: "Aktif", silo: "Parsial", kecamatan: "Balikpapan Utara" },
  { id: 6, name: "Puskesmas Gunung Sari Ilir", type: "Puskesmas", bor: 38, sisaKapasitas: 31, totalBed: 50, antrean: "Aktif", silo: "Terintegrasi", kecamatan: "Balikpapan Tengah" },
  { id: 7, name: "RS Awal Bros Balikpapan", type: "RS Swasta", bor: 78, sisaKapasitas: 33, totalBed: 150, antrean: "Aktif", silo: "Parsial", kecamatan: "Balikpapan Selatan" },
  { id: 8, name: "Puskesmas Manggar", type: "Puskesmas", bor: 52, sisaKapasitas: 19, totalBed: 40, antrean: "Non-Aktif", silo: "Silo", kecamatan: "Balikpapan Timur" },
  { id: 9, name: "RSUD Beriman Balikpapan", type: "RSUD", bor: 69, sisaKapasitas: 46, totalBed: 150, antrean: "Aktif", silo: "Terintegrasi", kecamatan: "Balikpapan Kota" },
  { id: 10, name: "Puskesmas Baru Tengah", type: "Puskesmas", bor: 41, sisaKapasitas: 28, totalBed: 70, antrean: "Aktif", silo: "Parsial", kecamatan: "Balikpapan Barat" },
];

// â”€â”€â”€ Doctor Data â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
type Doctor = {
  id: number; name: string; spec: string; facility: string;
  availability: "Tersedia" | "Sedang Praktik" | "Cuti";
  telemedicine: boolean; days: string; schedule: string; patients: number; rating: number;
  initials: string; color: string;
};

const doctors: Doctor[] = [
  { id: 1, name: "dr. Andi Wijaya, Sp.PD", spec: "Penyakit Dalam", facility: "RSUD dr. Kanujoso Djatiwibowo", availability: "Tersedia", telemedicine: true, days: "Senâ€“Jum", schedule: "08:00â€“13:00", patients: 12, rating: 4.9, initials: "AW", color: "#1A56DB" },
  { id: 2, name: "dr. Sari Kusuma, Sp.A", spec: "Anak", facility: "RS Hermina Balikpapan", availability: "Sedang Praktik", telemedicine: true, days: "Senâ€“Sab", schedule: "09:00â€“14:00", patients: 8, rating: 4.8, initials: "SK", color: "#059669" },
  { id: 3, name: "dr. Budi Santoso, Sp.OG", spec: "Kandungan", facility: "RSUD Beriman Balikpapan", availability: "Tersedia", telemedicine: false, days: "Selâ€“Sab", schedule: "10:00â€“15:00", patients: 5, rating: 4.7, initials: "BS", color: "#7C3AED" },
  { id: 4, name: "dr. Lina Marlena, Sp.JP", spec: "Jantung & Pembuluh Darah", facility: "RS Pertamina Balikpapan", availability: "Cuti", telemedicine: true, days: "Senâ€“Rab", schedule: "08:00â€“12:00", patients: 0, rating: 4.9, initials: "LM", color: "#DC2626" },
  { id: 5, name: "dr. Reza Firmansyah", spec: "Umum", facility: "Puskesmas Karang Joang", availability: "Sedang Praktik", telemedicine: true, days: "Senâ€“Jum", schedule: "07:30â€“12:00", patients: 18, rating: 4.6, initials: "RF", color: "#D97706" },
  { id: 6, name: "dr. Dewi Rahayu, Sp.Rad", spec: "Radiologi", facility: "RS Awal Bros Balikpapan", availability: "Tersedia", telemedicine: false, days: "Senâ€“Jum", schedule: "08:00â€“16:00", patients: 3, rating: 4.7, initials: "DR", color: "#0891B2" },
  { id: 7, name: "dr. Hendra Kurnia, Sp.B", spec: "Bedah Umum", facility: "RSUD dr. Kanujoso Djatiwibowo", availability: "Sedang Praktik", telemedicine: false, days: "Selâ€“Sab", schedule: "07:00â€“12:00", patients: 6, rating: 4.8, initials: "HK", color: "#4F46E5" },
  { id: 8, name: "dr. Maya Indah, Sp.GK", spec: "Gizi Klinik", facility: "Puskesmas Gunung Sari Ilir", availability: "Tersedia", telemedicine: true, days: "Senâ€“Rab", schedule: "09:00â€“14:00", patients: 4, rating: 4.5, initials: "MI", color: "#059669" },
  { id: 9, name: "dr. Fajar Nugroho, Sp.M", spec: "Mata", facility: "RS Hermina Balikpapan", availability: "Tersedia", telemedicine: true, days: "Rabâ€“Sab", schedule: "10:00â€“15:00", patients: 7, rating: 4.6, initials: "FN", color: "#0284C7" },
  { id: 10, name: "dr. Nita Permata, Sp.THT", spec: "THT", facility: "RSUD Beriman Balikpapan", availability: "Cuti", telemedicine: false, days: "Senâ€“Jum", schedule: "08:00â€“13:00", patients: 0, rating: 4.7, initials: "NP", color: "#BE185D" },
  { id: 11, name: "dr. Gunawan Saputra", spec: "Umum", facility: "Puskesmas Manggar", availability: "Sedang Praktik", telemedicine: true, days: "Senâ€“Sab", schedule: "07:00â€“12:00", patients: 21, rating: 4.4, initials: "GS", color: "#065F46" },
  { id: 12, name: "dr. Ratna Dewi, Sp.KK", spec: "Kulit & Kelamin", facility: "RS Restu Ibu", availability: "Tersedia", telemedicine: true, days: "Selâ€“Jum", schedule: "11:00â€“16:00", patients: 9, rating: 4.8, initials: "RD", color: "#9333EA" },
];

// â”€â”€â”€ Service Data â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
type MedService = {
  id: number; name: string; icon: React.ElementType; category: string;
  facilities: string[]; queue: number; waitMinutes: number;
  integrated: "Terintegrasi" | "Parsial" | "Belum"; avgCost: string;
};

const medServices: MedService[] = [
  { id: 1, name: "Poliklinik Umum", icon: HeartPulse, category: "Rawat Jalan", facilities: ["Puskesmas Karang Joang", "Puskesmas Gunung Sari Ilir", "Puskesmas Baru Tengah", "Puskesmas Manggar"], queue: 24, waitMinutes: 45, integrated: "Terintegrasi", avgCost: "Gratis (BPJS)" },
  { id: 2, name: "Poliklinik Anak", icon: Baby, category: "Rawat Jalan", facilities: ["RS Hermina Balikpapan", "RSUD Beriman Balikpapan", "Puskesmas Karang Joang"], queue: 12, waitMinutes: 30, integrated: "Terintegrasi", avgCost: "Gratis (BPJS)" },
  { id: 3, name: "Poliklinik Kandungan", icon: Baby, category: "Rawat Jalan", facilities: ["RSUD dr. Kanujoso Djatiwibowo", "RSUD Beriman Balikpapan", "RS Hermina Balikpapan"], queue: 8, waitMinutes: 20, integrated: "Terintegrasi", avgCost: "Gratis (BPJS)" },
  { id: 4, name: "Instalasi Gawat Darurat (IGD)", icon: AlertTriangle, category: "Darurat", facilities: ["RSUD dr. Kanujoso Djatiwibowo", "RS Pertamina Balikpapan", "RS Hermina Balikpapan", "RS Awal Bros Balikpapan", "RSUD Beriman Balikpapan"], queue: 6, waitMinutes: 0, integrated: "Terintegrasi", avgCost: "Berdasarkan tindakan" },
  { id: 5, name: "Rawat Inap (Umum)", icon: Bed, category: "Rawat Inap", facilities: ["RSUD dr. Kanujoso Djatiwibowo", "RS Pertamina Balikpapan", "RS Hermina Balikpapan", "RS Awal Bros Balikpapan"], queue: 3, waitMinutes: 0, integrated: "Parsial", avgCost: "Kelas Iâ€“III" },
  { id: 6, name: "Laboratorium Klinik", icon: Microscope, category: "Penunjang", facilities: ["RSUD dr. Kanujoso Djatiwibowo", "RS Pertamina Balikpapan", "Puskesmas Karang Joang", "Puskesmas Gunung Sari Ilir"], queue: 31, waitMinutes: 60, integrated: "Terintegrasi", avgCost: "Gratis (BPJS)" },
  { id: 7, name: "Radiologi & Imaging", icon: Bone, category: "Penunjang", facilities: ["RSUD dr. Kanujoso Djatiwibowo", "RS Awal Bros Balikpapan", "RS Pertamina Balikpapan"], queue: 9, waitMinutes: 40, integrated: "Parsial", avgCost: "Rp 150.000â€“500.000" },
  { id: 8, name: "Poliklinik Gigi & Mulut", icon: Stethoscope, category: "Rawat Jalan", facilities: ["Puskesmas Gunung Sari Ilir", "Puskesmas Baru Tengah", "RS Hermina Balikpapan"], queue: 15, waitMinutes: 35, integrated: "Belum", avgCost: "Gratis (BPJS)" },
  { id: 9, name: "Farmasi & Apotek", icon: Pill, category: "Penunjang", facilities: ["Semua RSUD & RS Swasta", "Semua Puskesmas"], queue: 42, waitMinutes: 15, integrated: "Terintegrasi", avgCost: "Gratis (BPJS)" },
  { id: 10, name: "Poliklinik Jantung", icon: HeartPulse, category: "Rawat Jalan", facilities: ["RSUD dr. Kanujoso Djatiwibowo", "RS Pertamina Balikpapan"], queue: 5, waitMinutes: 25, integrated: "Parsial", avgCost: "Gratis (BPJS)" },
  { id: 11, name: "Imunisasi & Vaksinasi", icon: Syringe, category: "Preventif", facilities: ["Semua Puskesmas", "RS Hermina Balikpapan"], queue: 19, waitMinutes: 20, integrated: "Terintegrasi", avgCost: "Gratis (Program)"},
  { id: 12, name: "Konsultasi Gizi", icon: HeartPulse, category: "Preventif", facilities: ["Puskesmas Gunung Sari Ilir", "RSUD Beriman Balikpapan"], queue: 4, waitMinutes: 15, integrated: "Belum", avgCost: "Gratis (BPJS)" },
];

// â”€â”€â”€ Map pin data (SVG coordinates within 560Ã—360 canvas) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
type MapPin = { id: number; name: string; type: string; bor: number; sisa: number; lat: number; lng: number; kecamatan: string };
type FacilityPlace = {
  address: string;
  rating: number;
  reviews: number;
  phone: string;
  hours: string;
  photoLabel: string;
  mapsUrl: string;
};

const mapPins: MapPin[] = [
  { id: 1, name: "RSUD dr. Kanujoso", type: "RSUD", bor: 87, sisa: 18, lat: -1.2196, lng: 116.8749, kecamatan: "Balikpapan Utara" },
  { id: 2, name: "RS Hermina", type: "RS Swasta", bor: 72, sisa: 42, lat: -1.2628, lng: 116.8587, kecamatan: "Balikpapan Selatan" },
  { id: 3, name: "RS Pertamina", type: "RS Khusus", bor: 65, sisa: 61, lat: -1.2732, lng: 116.8278, kecamatan: "Balikpapan Barat" },
  { id: 4, name: "RS Restu Ibu", type: "RS Swasta", bor: 91, sisa: 9, lat: -1.2527, lng: 116.8377, kecamatan: "Balikpapan Tengah" },
  { id: 5, name: "Puskesmas Karang Joang", type: "Puskesmas", bor: 45, sisa: 22, lat: -1.1485, lng: 116.8992, kecamatan: "Balikpapan Utara" },
  { id: 6, name: "Puskesmas Gunung Sari", type: "Puskesmas", bor: 38, sisa: 31, lat: -1.2565, lng: 116.8357, kecamatan: "Balikpapan Tengah" },
  { id: 7, name: "RS Awal Bros", type: "RS Swasta", bor: 78, sisa: 33, lat: -1.2644, lng: 116.8658, kecamatan: "Balikpapan Selatan" },
  { id: 8, name: "Puskesmas Manggar", type: "Puskesmas", bor: 52, sisa: 19, lat: -1.2045, lng: 116.9475, kecamatan: "Balikpapan Timur" },
  { id: 9, name: "RSUD Beriman", type: "RSUD", bor: 69, sisa: 46, lat: -1.2554, lng: 116.8862, kecamatan: "Balikpapan Kota" },
  { id: 10, name: "Puskesmas Baru Tengah", type: "Puskesmas", bor: 41, sisa: 28, lat: -1.2468, lng: 116.8158, kecamatan: "Balikpapan Barat" },
];

const facilityPlaces: Record<number, FacilityPlace> = {
  1: {
    address: "Jl. MT Haryono, Batu Ampar, Balikpapan Utara",
    rating: 4.2,
    reviews: 1480,
    phone: "(0542) 873901",
    hours: "Buka 24 jam",
    photoLabel: "RSUD dr. Kanujoso Djatiwibowo",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=RSUD%20dr.%20Kanujoso%20Djatiwibowo%20Balikpapan",
  },
  2: {
    address: "Jl. MT Haryono, Damai, Balikpapan Selatan",
    rating: 4.4,
    reviews: 930,
    phone: "(0542) 8532525",
    hours: "Buka 24 jam",
    photoLabel: "RS Hermina Balikpapan",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=RS%20Hermina%20Balikpapan",
  },
  3: {
    address: "Jl. Jenderal Sudirman No. 1, Balikpapan Barat",
    rating: 4.3,
    reviews: 870,
    phone: "(0542) 734020",
    hours: "Buka 24 jam",
    photoLabel: "RS Pertamina Balikpapan",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=RS%20Pertamina%20Balikpapan",
  },
  4: {
    address: "Jl. Ahmad Yani No. 6, Balikpapan Tengah",
    rating: 4.1,
    reviews: 760,
    phone: "(0542) 421155",
    hours: "Buka 24 jam",
    photoLabel: "RS Restu Ibu",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=RS%20Restu%20Ibu%20Balikpapan",
  },
  5: {
    address: "Karang Joang, Balikpapan Utara",
    rating: 4.0,
    reviews: 210,
    phone: "(0542) 000000",
    hours: "Sen-Sab 08.00-14.00",
    photoLabel: "Puskesmas Karang Joang",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Puskesmas%20Karang%20Joang%20Balikpapan",
  },
  6: {
    address: "Gunung Sari Ilir, Balikpapan Tengah",
    rating: 4.2,
    reviews: 260,
    phone: "(0542) 000000",
    hours: "Sen-Sab 08.00-14.00",
    photoLabel: "Puskesmas Gunung Sari Ilir",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Puskesmas%20Gunung%20Sari%20Ilir%20Balikpapan",
  },
  7: {
    address: "Jl. MT Haryono, Balikpapan Selatan",
    rating: 4.5,
    reviews: 1100,
    phone: "(0542) 8860888",
    hours: "Buka 24 jam",
    photoLabel: "RS Awal Bros Balikpapan",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=RS%20Awal%20Bros%20Balikpapan",
  },
  8: {
    address: "Manggar, Balikpapan Timur",
    rating: 4.1,
    reviews: 190,
    phone: "(0542) 000000",
    hours: "Sen-Sab 08.00-14.00",
    photoLabel: "Puskesmas Manggar",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Puskesmas%20Manggar%20Balikpapan",
  },
  9: {
    address: "Balikpapan Kota, Kota Balikpapan",
    rating: 4.2,
    reviews: 640,
    phone: "(0542) 000000",
    hours: "Buka 24 jam",
    photoLabel: "RSUD Beriman Balikpapan",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=RSUD%20Beriman%20Balikpapan",
  },
  10: {
    address: "Baru Tengah, Balikpapan Barat",
    rating: 4.0,
    reviews: 180,
    phone: "(0542) 000000",
    hours: "Sen-Sab 08.00-14.00",
    photoLabel: "Puskesmas Baru Tengah",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Puskesmas%20Baru%20Tengah%20Balikpapan",
  },
};

type MapView = { centerLat: number; centerLng: number; zoom: number; width: number; height: number; tileSize: number };

const MAP_VIEW: MapView = { centerLat: -1.2387, centerLng: 116.8667, zoom: 12, width: 560, height: 400, tileSize: 256 };

function lngToWorldX(lng: number, view: MapView) {
  return ((lng + 180) / 360) * Math.pow(2, view.zoom) * view.tileSize;
}
function latToWorldY(lat: number, view: MapView) {
  const rad = lat * Math.PI / 180;
  return ((1 - Math.log(Math.tan(rad) + 1 / Math.cos(rad)) / Math.PI) / 2) * Math.pow(2, view.zoom) * view.tileSize;
}
function projectLatLng(lat: number, lng: number, view: MapView) {
  const centerX = lngToWorldX(view.centerLng, view);
  const centerY = latToWorldY(view.centerLat, view);
  return {
    x: view.width / 2 + lngToWorldX(lng, view) - centerX,
    y: view.height / 2 + latToWorldY(lat, view) - centerY,
  };
}
function getVisibleMapTiles(view: MapView) {
  const centerX = lngToWorldX(view.centerLng, view);
  const centerY = latToWorldY(view.centerLat, view);
  const topLeftX = centerX - view.width / 2;
  const topLeftY = centerY - view.height / 2;
  const startTileX = Math.floor(topLeftX / view.tileSize);
  const startTileY = Math.floor(topLeftY / view.tileSize);
  const endTileX = Math.floor((topLeftX + view.width) / view.tileSize);
  const endTileY = Math.floor((topLeftY + view.height) / view.tileSize);
  const tiles: { x: number; y: number; left: number; top: number }[] = [];

  for (let x = startTileX; x <= endTileX; x++) {
    for (let y = startTileY; y <= endTileY; y++) {
      tiles.push({
        x,
        y,
        left: x * view.tileSize - topLeftX,
        top: y * view.tileSize - topLeftY,
      });
    }
  }

  return tiles;
}

// â”€â”€â”€ Dashboard chart data â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const borChartData = [
  { name: "RS Hermina", sisa: 42, terisi: 108 },
  { name: "RS Pertamina", sisa: 61, terisi: 114 },
  { name: "RSUD Kanujoso", sisa: 18, terisi: 131 },
  { name: "RS Awal Bros", sisa: 33, terisi: 117 },
  { name: "RSUD Beriman", sisa: 46, terisi: 104 },
];
const queuePieData = [{ name: "Online", value: 68 }, { name: "In-Person", value: 32 }];
const siloPieData = [{ name: "Terintegrasi", value: 35 }, { name: "Parsial", value: 40 }, { name: "Silo", value: 25 }];
const sparkActive = [980, 1050, 1020, 1100, 1080, 1150, 1200, 1180, 1247].map((v) => ({ v }));
const sparkInteg = [38, 42, 48, 52, 55, 58, 59, 60, 60].map((v) => ({ v }));
const sparkBOR = [62, 65, 68, 71, 69, 72, 70, 73, 71].map((v) => ({ v }));

const KECAMATAN = ["Semua Kecamatan", "Balikpapan Utara", "Balikpapan Selatan", "Balikpapan Barat", "Balikpapan Timur", "Balikpapan Tengah", "Balikpapan Kota"];
const FASKES_OPTS = ["Semua Fasilitas", "RSUD dr. Kanujoso Djatiwibowo", "RS Hermina Balikpapan", "RS Pertamina Balikpapan", "RSUD Beriman Balikpapan"];
const LAYANAN_OPTS = ["Semua Tipe", "RSUD", "RS Swasta", "RS Khusus", "Puskesmas"];
const ITEMS_PER_PAGE = 5;

// â”€â”€â”€ Helpers â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function getBORStatus(bor: number) {
  if (bor >= 85) return { label: "Kritis", bg: "bg-red-100", text: "text-red-700", dot: "#DC2626" };
  if (bor >= 70) return { label: "Peringatan", bg: "bg-amber-100", text: "text-amber-700", dot: "#D97706" };
  return { label: "Aman", bg: "bg-emerald-100", text: "text-emerald-700", dot: "#059669" };
}
function getPinColor(bor: number) {
  if (bor >= 85) return "#DC2626";
  if (bor >= 70) return "#D97706";
  return "#059669";
}
function getSiloStyle(silo: string) {
  if (silo === "Terintegrasi") return { bg: "bg-emerald-100", text: "text-emerald-700" };
  if (silo === "Parsial") return { bg: "bg-amber-100", text: "text-amber-700" };
  return { bg: "bg-red-100", text: "text-red-700" };
}
function getAvailStyle(av: string) {
  if (av === "Tersedia") return { bg: "bg-emerald-100", text: "text-emerald-700" };
  if (av === "Sedang Praktik") return { bg: "bg-blue-100", text: "text-blue-700" };
  return { bg: "bg-slate-100", text: "text-slate-500" };
}
function getIntStyle(s: string) {
  if (s === "Terintegrasi") return { bg: "bg-emerald-100", text: "text-emerald-700", icon: CheckCircle2 };
  if (s === "Parsial") return { bg: "bg-amber-100", text: "text-amber-700", icon: AlertCircle };
  return { bg: "bg-red-100", text: "text-red-700", icon: XCircle };
}

// â”€â”€â”€ Shared UI Atoms â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function Badge({ label, bg, text, dot }: { label: string; bg: string; text: string; dot?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${bg} ${text}`} style={{ fontFamily: FONT }}>
      {dot && <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ backgroundColor: dot }} />}
      {label}
    </span>
  );
}

function Dropdown({ label, options, value, onChange }: { label: string; options: string[]; value: string; onChange: (v: string) => void }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <button onClick={() => setOpen(!open)} className="flex items-center gap-2 px-3 py-2 bg-card border border-border rounded-lg text-sm text-foreground hover:border-primary/40 transition-colors min-w-[190px] justify-between shadow-sm" style={{ fontFamily: FONT }}>
        <span className="text-muted-foreground text-xs mr-1">{label}:</span>
        <span className="truncate flex-1 text-left text-xs">{value}</span>
        <ChevronDown size={13} className={`text-muted-foreground transition-transform shrink-0 ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="absolute top-full mt-1 left-0 bg-card border border-border rounded-lg shadow-lg z-50 min-w-full overflow-hidden">
          {options.map((opt) => (
            <button key={opt} onClick={() => { onChange(opt); setOpen(false); }} className={`block w-full text-left px-3 py-2 text-xs hover:bg-accent transition-colors ${opt === value ? "text-primary font-semibold" : "text-foreground"}`} style={{ fontFamily: FONT }}>{opt}</button>
          ))}
        </div>
      )}
    </div>
  );
}

function Sparkline({ data, color }: { data: { v: number }[]; color: string }) {
  return (
    <LineChart width={72} height={28} data={data}>
      <Line type="monotone" dataKey="v" stroke={color} strokeWidth={2} dot={false} />
    </LineChart>
  );
}

function PageHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div>
      <h1 className="text-lg font-bold text-foreground" style={{ fontFamily: FONT }}>{title}</h1>
      <p className="text-xs text-muted-foreground mt-0.5" style={{ fontFamily: FONT }}>{subtitle}</p>
    </div>
  );
}

// â”€â”€â”€ Dashboard Charts â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const CustomBarTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-card border border-border rounded-lg p-3 shadow-lg text-xs" style={{ fontFamily: FONT }}>
      <div className="font-semibold text-foreground mb-2">{label}</div>
      <div className="flex items-center gap-2 text-blue-600"><span className="w-2 h-2 rounded-full bg-blue-500 inline-block" /> Terisi: {payload[0]?.value} bed</div>
      <div className="flex items-center gap-2 text-emerald-600 mt-1"><span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" /> Sisa: {payload[1]?.value} bed</div>
    </div>
  );
};
const CustomPieTooltip = ({ active, payload }: any) => {
  if (!active || !payload?.length) return null;
  return <div className="bg-card border border-border rounded-lg px-3 py-2 shadow-lg text-xs" style={{ fontFamily: FONT }}><span className="font-semibold">{payload[0].name}:</span> {payload[0].value}%</div>;
};

function DonutChart({ data, colors, title, centerLabel }: { data: { name: string; value: number }[]; colors: string[]; title: string; centerLabel: string }) {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="text-sm font-semibold text-foreground" style={{ fontFamily: FONT }}>{title}</div>
      <div className="relative">
        <PieChart width={140} height={140}>
          <Pie data={data} cx={70} cy={70} innerRadius={42} outerRadius={62} dataKey="value" paddingAngle={3}>
            {data.map((_, i) => <Cell key={i} fill={colors[i]} />)}
          </Pie>
          <Tooltip content={<CustomPieTooltip />} />
        </PieChart>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-lg font-bold" style={{ fontFamily: MONO, color: colors[0] }}>{centerLabel}</span>
        </div>
      </div>
      <div className="flex flex-col gap-1.5 w-full">
        {data.map((d, i) => (
          <div key={d.name} className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: colors[i] }} />
              <span className="text-muted-foreground" style={{ fontFamily: FONT }}>{d.name}</span>
            </div>
            <span className="font-medium" style={{ fontFamily: MONO, color: colors[i] }}>{d.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function KPICard({ title, value, subtitle, trend, trendUp, sparkData, accentColor, icon: Icon }: {
  title: string; value: string; subtitle: string; trend: string; trendUp: boolean;
  sparkData: { v: number }[]; accentColor: string; icon: React.ElementType;
}) {
  return (
    <div className="bg-card rounded-xl shadow-sm border border-border p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: accentColor + "18" }}>
            <Icon size={16} style={{ color: accentColor }} />
          </div>
          <span className="text-xs text-muted-foreground font-medium uppercase tracking-wide" style={{ fontFamily: FONT }}>{title}</span>
        </div>
        <Sparkline data={sparkData} color={accentColor} />
      </div>
      <div>
        <div className="text-3xl font-bold tracking-tight" style={{ fontFamily: MONO, color: accentColor }}>{value}</div>
        <div className="text-xs text-muted-foreground mt-0.5" style={{ fontFamily: FONT }}>{subtitle}</div>
      </div>
      <div className="flex items-center gap-1">
        {trendUp ? <TrendingUp size={12} className="text-emerald-500" /> : <TrendingDown size={12} className="text-red-500" />}
        <span className={`text-xs font-medium ${trendUp ? "text-emerald-600" : "text-red-600"}`} style={{ fontFamily: FONT }}>{trend}</span>
        <span className="text-xs text-muted-foreground ml-1" style={{ fontFamily: FONT }}>vs bulan lalu</span>
      </div>
    </div>
  );
}

// â”€â”€â”€ PAGE: Dashboard â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function DashboardPage({ activeView }: { activeView: "citizen" | "gov" }) {
  const [kecamatan, setKecamatan] = useState("Semua Kecamatan");
  const [faskesFilter, setFaskesFilter] = useState("Semua Fasilitas");
  const [layanan, setLayanan] = useState("Semua Tipe");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const filtered = useMemo(() => facilities.filter((f) => {
    if (kecamatan !== "Semua Kecamatan" && f.kecamatan !== kecamatan) return false;
    if (layanan !== "Semua Tipe" && f.type !== layanan) return false;
    if (faskesFilter !== "Semua Fasilitas" && f.name !== faskesFilter) return false;
    if (searchQuery && !f.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  }), [kecamatan, faskesFilter, layanan, searchQuery]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);
  const totalBeds = facilities.reduce((s, f) => s + f.totalBed, 0);
  const totalOccupied = facilities.reduce((s, f) => s + (f.totalBed - f.sisaKapasitas), 0);
  const totalSisa = totalBeds - totalOccupied;

  return (
    <div className="flex h-full min-h-0 flex-col gap-4">
      <div className="flex items-center justify-between">
        <PageHeader title="Dashboard Kesehatan Publik" subtitle="Pemantauan real-time BOR & status antrean seluruh fasilitas kesehatan Kota Balikpapan" />
        <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border ${activeView === "gov" ? "bg-primary/10 text-primary border-primary/20" : "bg-emerald-50 text-emerald-700 border-emerald-200"}`} style={{ fontFamily: FONT }}>
          {activeView === "gov" ? <Lock size={11} /> : <Globe size={11} />}
          {activeView === "gov" ? "Government Executive View" : "Citizen Public View"}
        </div>
      </div>

      <div className="flex items-center gap-3 flex-wrap">
        <Dropdown label="Kecamatan" options={KECAMATAN} value={kecamatan} onChange={(v) => { setKecamatan(v); setCurrentPage(1); }} />
        <Dropdown label="Faskes" options={FASKES_OPTS} value={faskesFilter} onChange={(v) => { setFaskesFilter(v); setCurrentPage(1); }} />
        <Dropdown label="Layanan" options={LAYANAN_OPTS} value={layanan} onChange={(v) => { setLayanan(v); setCurrentPage(1); }} />
        {activeView === "gov" && (
          <div className="ml-auto flex items-center gap-1.5 text-xs text-muted-foreground bg-card border border-border px-3 py-2 rounded-lg" style={{ fontFamily: FONT }}>
            <Activity size={12} className="text-primary" />Data diperbarui setiap 5 menit
          </div>
        )}
      </div>

      <div className="grid grid-cols-3 gap-4">
        <KPICard title="Total Pasien Aktif" value="1,247" subtitle="Di seluruh fasilitas kesehatan" trend="+8.2%" trendUp={true} sparkData={sparkActive} accentColor="#1A56DB" icon={Activity} />
        <KPICard title="Integrasi SATUSEHAT" value="60%" subtitle="6 dari 10 faskes terintegrasi penuh" trend="+5%" trendUp={true} sparkData={sparkInteg} accentColor="#059669" icon={ShieldCheck} />
        <KPICard title="Kapasitas Bed (BOR)" value={`${totalSisa}`} subtitle={`${totalOccupied} terisi dari ${totalBeds} total tempat tidur`} trend="-3.1%" trendUp={false} sparkData={sparkBOR} accentColor="#D97706" icon={Bed} />
      </div>

      <div className="grid grid-cols-5 gap-4">
        <div className="col-span-3 bg-card rounded-xl border border-border shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-foreground" style={{ fontFamily: FONT }}>Sisa Kapasitas Bed per Faskes</h3>
              <p className="text-xs text-muted-foreground mt-0.5" style={{ fontFamily: FONT }}>Top 5 rumah sakit â€” kapasitas terisi vs tersedia</p>
            </div>
            <div className="flex items-center gap-3 text-xs text-muted-foreground" style={{ fontFamily: FONT }}>
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-sm bg-blue-500 inline-block" />Terisi</span>
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-sm bg-emerald-400 inline-block" />Tersedia</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={borChartData} barSize={18} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(15,23,42,0.06)" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 11, fontFamily: FONT, fill: "#64748B" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fontFamily: MONO, fill: "#64748B" }} axisLine={false} tickLine={false} width={30} />
              <Tooltip content={<CustomBarTooltip />} cursor={{ fill: "rgba(15,23,42,0.03)" }} />
              <Bar dataKey="terisi" fill="#3B82F6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="sisa" fill="#34D399" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="col-span-2 bg-card rounded-xl border border-border shadow-sm p-5 flex flex-col gap-5">
          <h3 className="text-sm font-semibold text-foreground" style={{ fontFamily: FONT }}>Komposisi Status</h3>
          <div className="flex items-start justify-around gap-4 flex-1">
            <DonutChart data={queuePieData} colors={["#1A56DB", "#93C5FD"]} title="Status Antrean" centerLabel="68%" />
            <div className="w-px bg-border self-stretch" />
            <DonutChart data={siloPieData} colors={["#059669", "#D97706", "#DC2626"]} title="Silo Data" centerLabel="35%" />
          </div>
        </div>
      </div>

      {activeView === "gov" && (
        <div className="grid grid-cols-3 gap-4">
          {[
            { icon: Building2, color: "#1A56DB", label: "Unit Kerja Aktif", value: "24 / 28", sub: "unit kerja terintegrasi" },
            { icon: AlertTriangle, color: "#D97706", label: "Faskes Kapasitas Kritis", value: "2", sub: "perlu intervensi segera" },
            { icon: ShieldCheck, color: "#059669", label: "Kepatuhan Pelaporan", value: "87.5%", sub: "laporan harian terkirim" },
          ].map(({ icon: Icon, color, label, value, sub }) => (
            <div key={label} className="bg-card rounded-xl border border-border shadow-sm p-4 flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: color + "18" }}>
                <Icon size={18} style={{ color }} />
              </div>
              <div>
                <div className="text-xs text-muted-foreground font-medium" style={{ fontFamily: FONT }}>{label}</div>
                <div className="text-2xl font-bold mt-0.5" style={{ fontFamily: MONO, color }}>{value}</div>
                <div className="text-xs text-muted-foreground" style={{ fontFamily: FONT }}>{sub}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Table */}
      <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <div>
            <h3 className="text-sm font-semibold text-foreground" style={{ fontFamily: FONT }}>Katalog Layanan Kesehatan & Fasilitas</h3>
            <p className="text-xs text-muted-foreground mt-0.5" style={{ fontFamily: FONT }}>{filtered.length} fasilitas ditemukan</p>
          </div>
          <div className="flex items-center gap-2 bg-muted rounded-lg px-3 py-2 w-52">
            <Search size={13} className="text-muted-foreground shrink-0" />
            <input type="text" placeholder="Cari fasilitas..." value={searchQuery} onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }} className="bg-transparent border-none outline-none text-xs text-foreground placeholder:text-muted-foreground w-full" style={{ fontFamily: FONT }} />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="bg-muted/50 border-b border-border">
                {["No", "Nama Fasilitas Kesehatan", "Tipe Faskes", "BOR (%)", "Sisa Bed", "Antrean Online", "Status Silo", "Kecamatan"].map((col) => (
                  <th key={col} className="text-left px-4 py-3 font-semibold text-muted-foreground uppercase tracking-wide whitespace-nowrap" style={{ fontFamily: FONT, fontSize: "10px" }}>{col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paginated.length === 0 ? (
                <tr><td colSpan={8} className="text-center py-10 text-muted-foreground text-sm" style={{ fontFamily: FONT }}>Tidak ada data ditemukan</td></tr>
              ) : paginated.map((f, idx) => {
                const borSt = getBORStatus(f.bor);
                const siloSt = getSiloStyle(f.silo);
                const antrSt = f.antrean === "Aktif" ? { bg: "bg-blue-100", text: "text-blue-700" } : { bg: "bg-slate-100", text: "text-slate-500" };
                return (
                  <tr key={f.id} className="border-b border-border last:border-0 hover:bg-accent/30 transition-colors">
                    <td className="px-4 py-3 text-muted-foreground" style={{ fontFamily: MONO }}>{(currentPage - 1) * ITEMS_PER_PAGE + idx + 1}</td>
                    <td className="px-4 py-3"><div className="font-semibold text-foreground" style={{ fontFamily: FONT }}>{f.name}</div></td>
                    <td className="px-4 py-3"><Badge label={f.type} bg="bg-slate-100" text="text-slate-600" /></td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-14 h-1.5 bg-muted rounded-full overflow-hidden"><div className="h-full rounded-full" style={{ width: `${f.bor}%`, backgroundColor: borSt.dot }} /></div>
                        <span className="font-medium" style={{ fontFamily: MONO, color: borSt.dot }}>{f.bor}%</span>
                        <Badge label={borSt.label} bg={borSt.bg} text={borSt.text} />
                      </div>
                    </td>
                    <td className="px-4 py-3"><span className="font-bold text-foreground" style={{ fontFamily: MONO }}>{f.sisaKapasitas}</span><span className="text-muted-foreground">/{f.totalBed}</span></td>
                    <td className="px-4 py-3"><Badge label={f.antrean} bg={antrSt.bg} text={antrSt.text} /></td>
                    <td className="px-4 py-3"><Badge label={f.silo} bg={siloSt.bg} text={siloSt.text} /></td>
                    <td className="px-4 py-3 text-muted-foreground whitespace-nowrap" style={{ fontFamily: FONT }}>{f.kecamatan}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between px-5 py-3 border-t border-border">
          <span className="text-xs text-muted-foreground" style={{ fontFamily: FONT }}>Menampilkan {Math.min((currentPage - 1) * ITEMS_PER_PAGE + 1, filtered.length)}â€“{Math.min(currentPage * ITEMS_PER_PAGE, filtered.length)} dari {filtered.length} fasilitas</span>
          <div className="flex items-center gap-1">
            <button onClick={() => setCurrentPage((p) => Math.max(1, p - 1))} disabled={currentPage === 1} className="w-7 h-7 rounded-md flex items-center justify-center text-muted-foreground hover:bg-accent disabled:opacity-40 disabled:cursor-not-allowed transition-colors"><ChevronLeft size={14} /></button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button key={page} onClick={() => setCurrentPage(page)} className={`w-7 h-7 rounded-md flex items-center justify-center text-xs font-medium transition-colors ${page === currentPage ? "bg-primary text-white" : "text-muted-foreground hover:bg-accent"}`} style={{ fontFamily: MONO }}>{page}</button>
            ))}
            <button onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages || totalPages === 0} className="w-7 h-7 rounded-md flex items-center justify-center text-muted-foreground hover:bg-accent disabled:opacity-40 disabled:cursor-not-allowed transition-colors"><ChevronRight size={14} /></button>
          </div>
        </div>
      </div>
    </div>
  );
}

// â”€â”€â”€ PAGE: Dokter â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const SPECS = ["Semua Spesialisasi", "Umum", "Penyakit Dalam", "Anak", "Kandungan", "Jantung & Pembuluh Darah", "Bedah Umum", "Radiologi", "Gizi Klinik", "Mata", "THT", "Kulit & Kelamin"];
const FASKES_DOC = ["Semua Faskes", ...Array.from(new Set(doctors.map((d) => d.facility)))];

function DoctorPage() {
  const [spec, setSpec] = useState("Semua Spesialisasi");
  const [faskes, setFaskes] = useState("Semua Faskes");
  const [search, setSearch] = useState("");

  const filtered = doctors.filter((d) => {
    if (spec !== "Semua Spesialisasi" && d.spec !== spec) return false;
    if (faskes !== "Semua Faskes" && d.facility !== faskes) return false;
    if (search && !d.name.toLowerCase().includes(search.toLowerCase()) && !d.spec.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const total = doctors.length;
  const available = doctors.filter((d) => d.availability === "Tersedia").length;
  const practicing = doctors.filter((d) => d.availability === "Sedang Praktik").length;
  const onLeave = doctors.filter((d) => d.availability === "Cuti").length;
  const telemed = doctors.filter((d) => d.telemedicine).length;

  return (
    <div className="flex flex-col gap-5">
      <PageHeader title="Direktori & Jadwal Dokter Terintegrasi" subtitle="Manajemen SDM kesehatan dan dukungan telemedicine seluruh faskes Kota Balikpapan" />

      {/* Stats row */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: "Total Dokter", value: total, color: "#1A56DB", icon: Users },
          { label: "Tersedia", value: available, color: "#059669", icon: CheckCircle2 },
          { label: "Sedang Praktik", value: practicing, color: "#3B82F6", icon: Activity },
          { label: "Dukung Telemedicine", value: telemed, color: "#7C3AED", icon: Video },
        ].map(({ label, value, color, icon: Icon }) => (
          <div key={label} className="bg-card rounded-xl border border-border shadow-sm p-4 flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: color + "15" }}>
              <Icon size={16} style={{ color }} />
            </div>
            <div>
              <div className="text-xl font-bold" style={{ fontFamily: MONO, color }}>{value}</div>
              <div className="text-xs text-muted-foreground" style={{ fontFamily: FONT }}>{label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 flex-wrap">
        <Dropdown label="Spesialisasi" options={SPECS} value={spec} onChange={setSpec} />
        <Dropdown label="Faskes" options={FASKES_DOC} value={faskes} onChange={setFaskes} />
        <div className="flex items-center gap-2 bg-card border border-border rounded-lg px-3 py-2 w-52 shadow-sm">
          <Search size={13} className="text-muted-foreground shrink-0" />
          <input type="text" placeholder="Cari dokter..." value={search} onChange={(e) => setSearch(e.target.value)} className="bg-transparent border-none outline-none text-xs text-foreground placeholder:text-muted-foreground w-full" style={{ fontFamily: FONT }} />
        </div>
        <span className="text-xs text-muted-foreground ml-auto" style={{ fontFamily: FONT }}>{filtered.length} dokter ditemukan</span>
      </div>

      {/* Doctor grid */}
      <div className="grid grid-cols-3 gap-4">
        {filtered.map((doc) => {
          const avSt = getAvailStyle(doc.availability);
          return (
            <div key={doc.id} className="bg-card rounded-xl border border-border shadow-sm p-5 hover:shadow-md hover:border-primary/20 transition-all group">
              <div className="flex items-start gap-4">
                {/* Avatar */}
                <div className="w-14 h-14 rounded-xl shrink-0 flex items-center justify-center text-white font-bold text-lg" style={{ backgroundColor: doc.color, fontFamily: MONO }}>
                  {doc.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-foreground text-sm leading-tight truncate" style={{ fontFamily: FONT }}>{doc.name}</div>
                  <div className="text-xs text-primary font-medium mt-0.5" style={{ fontFamily: FONT }}>{doc.spec}</div>
                  <div className="flex items-center gap-1 mt-1.5 flex-wrap">
                    <Badge label={doc.availability} bg={avSt.bg} text={avSt.text} dot={doc.availability === "Tersedia" ? "#059669" : doc.availability === "Sedang Praktik" ? "#3B82F6" : "#94A3B8"} />
                    {doc.telemedicine && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-violet-100 text-violet-700">
                        <Video size={10} />Telemedicine
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-border flex flex-col gap-2">
                <div className="flex items-center gap-2 text-xs text-muted-foreground" style={{ fontFamily: FONT }}>
                  <Building2 size={12} className="shrink-0 text-primary/60" />
                  <span className="truncate">{doc.facility}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 text-muted-foreground" style={{ fontFamily: FONT }}>
                    <Calendar size={12} className="text-primary/60" />{doc.days}
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground" style={{ fontFamily: FONT }}>
                    <Clock size={12} className="text-primary/60" />{doc.schedule}
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs mt-1">
                  <div className="flex items-center gap-1">
                    {[1,2,3,4,5].map((s) => (
                      <Star key={s} size={10} fill={s <= Math.floor(doc.rating) ? "#F59E0B" : "none"} stroke={s <= Math.floor(doc.rating) ? "#F59E0B" : "#CBD5E1"} />
                    ))}
                    <span className="ml-1 text-muted-foreground" style={{ fontFamily: MONO }}>{doc.rating}</span>
                  </div>
                  {doc.availability !== "Cuti" && (
                    <span className="text-muted-foreground" style={{ fontFamily: FONT }}>
                      <span className="font-mono font-semibold text-foreground" style={{ fontFamily: MONO }}>{doc.patients}</span> pasien hari ini
                    </span>
                  )}
                </div>
              </div>

              <button className="mt-3 w-full py-2 rounded-lg text-xs font-semibold border border-primary/20 text-primary hover:bg-primary hover:text-white transition-all" style={{ fontFamily: FONT }}>
                {doc.telemedicine ? "Konsultasi / Telemedicine" : "Lihat Jadwal"}
              </button>
            </div>
          );
        })}
        {filtered.length === 0 && (
          <div className="col-span-3 py-16 text-center text-muted-foreground text-sm" style={{ fontFamily: FONT }}>
            Tidak ada dokter yang sesuai filter.
          </div>
        )}
      </div>
    </div>
  );
}

// â”€â”€â”€ PAGE: Lokasi â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function LocationPage() {
  const [hoveredPin, setHoveredPin] = useState<number | null>(null);
  const [selectedPin, setSelectedPin] = useState<number | null>(null);
  const [mapCenter, setMapCenter] = useState({ lat: MAP_VIEW.centerLat, lng: MAP_VIEW.centerLng });
  const [zoom, setZoom] = useState(MAP_VIEW.zoom);
  const mapRef = useRef<HTMLDivElement | null>(null);
  const [mapSize, setMapSize] = useState({ width: MAP_VIEW.width, height: MAP_VIEW.height });

  const sortedFacilities = [...facilities].sort((a, b) => b.sisaKapasitas - a.sisaKapasitas);
  const selectedMapPin = selectedPin ? mapPins.find((pin) => pin.id === selectedPin) : null;
  const selectedFacility = selectedPin ? facilities.find((facility) => facility.id === selectedPin) : null;
  const selectedPlace = selectedPin ? facilityPlaces[selectedPin] : null;
  const mapView = useMemo(
    () => ({
      ...MAP_VIEW,
      centerLat: mapCenter.lat,
      centerLng: mapCenter.lng,
      zoom,
      width: Math.max(mapSize.width, 320),
      height: Math.max(mapSize.height, 320),
    }),
    [mapCenter.lat, mapCenter.lng, mapSize.height, mapSize.width, zoom]
  );
  const visibleMapTiles = useMemo(() => getVisibleMapTiles(mapView), [mapView]);
  const projectedPins = useMemo(
    () => mapPins.map((pin) => ({ ...pin, ...projectLatLng(pin.lat, pin.lng, mapView) })),
    [mapView]
  );

  useEffect(() => {
    const el = mapRef.current;
    if (!el) return;

    const updateSize = () => {
      setMapSize({
        width: Math.round(el.clientWidth),
        height: Math.round(el.clientHeight),
      });
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const focusPin = (pin: MapPin) => {
    setSelectedPin(pin.id);
    setMapCenter({ lat: pin.lat, lng: pin.lng });
    setZoom((current) => Math.max(current, 14));
  };

  const zoomIn = () => setZoom((current) => Math.min(current + 1, 16));
  const zoomOut = () => setZoom((current) => Math.max(current - 1, 11));

  return (
    <div className="flex flex-col gap-5">
      <PageHeader title="Pemetaan Layanan Kesehatan Balikpapan" subtitle="Visualisasi interaktif kapasitas dan lokasi seluruh faskes â€” klik pin untuk detail, rekomendasi alternatif otomatis" />

      {/* Legend */}
      <div className="flex items-center gap-4 flex-wrap">
        {[
          { color: "#059669", label: "Kapasitas Tersedia (BOR < 70%)" },
          { color: "#D97706", label: "Hampir Penuh (BOR 70â€“84%)" },
          { color: "#DC2626", label: "Kritis / Penuh (BOR â‰¥ 85%)" },
        ].map(({ color, label }) => (
          <div key={label} className="flex items-center gap-2 text-xs text-muted-foreground" style={{ fontFamily: FONT }}>
            <span className="w-3 h-3 rounded-full border-2 border-white shadow inline-block" style={{ backgroundColor: color }} />
            {label}
          </div>
        ))}
        <div className="ml-auto flex items-center gap-1.5 text-xs text-muted-foreground bg-card border border-border px-3 py-1.5 rounded-lg" style={{ fontFamily: FONT }}>
          <Activity size={11} className="text-emerald-500" />Data real-time Â· 16 Jun 2026, 08:42
        </div>
      </div>

      <div className="flex flex-1 min-h-[640px] gap-4">
        {/* Left panel */}
        <div className="w-72 shrink-0 flex flex-col gap-0 bg-card rounded-xl border border-border shadow-sm overflow-hidden">
          <div className="px-4 py-3 border-b border-border bg-muted/40">
            <div className="text-xs font-semibold text-foreground uppercase tracking-wide" style={{ fontFamily: FONT }}>Rekomendasi Faskes</div>
            <div className="text-xs text-muted-foreground mt-0.5" style={{ fontFamily: FONT }}>Diurutkan: sisa kapasitas terbanyak</div>
          </div>
          <div className="overflow-y-auto flex-1 divide-y divide-border">
            {sortedFacilities.map((f) => {
              const borSt = getBORStatus(f.bor);
              const isRec = f.sisaKapasitas >= 30;
              const isSelected = selectedPin === f.id;
              return (
                <button
                  key={f.id}
                  onClick={() => {
                    const pin = mapPins.find((p) => p.id === f.id);
                    if (pin) focusPin(pin);
                    else setSelectedPin(isSelected ? null : f.id);
                  }}
                  className={`w-full text-left px-4 py-3 hover:bg-accent/50 transition-colors ${isSelected ? "bg-accent border-l-2 border-primary" : ""}`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-semibold text-foreground leading-tight truncate" style={{ fontFamily: FONT }}>{f.name}</div>
                      <div className="flex items-center gap-1.5 mt-1.5 flex-wrap">
                        <span className="text-xs" style={{ fontFamily: FONT, color: borSt.dot }}>
                          <span className="font-mono font-bold" style={{ fontFamily: MONO }}>{f.sisaKapasitas}</span> sisa bed
                        </span>
                        <Badge label={`BOR ${f.bor}%`} bg={borSt.bg} text={borSt.text} />
                      </div>
                    </div>
                    {isRec && (
                      <span className="text-xs bg-emerald-50 text-emerald-700 border border-emerald-200 px-1.5 py-0.5 rounded-md font-medium whitespace-nowrap shrink-0" style={{ fontFamily: FONT, fontSize: "9px" }}>
                        âœ“ Alternatif
                      </span>
                    )}
                  </div>
                  <div className="mt-1.5 flex items-center gap-1.5 text-xs text-muted-foreground" style={{ fontFamily: FONT }}>
                    <MapPin size={10} />{f.kecamatan}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Map area */}
        <div
          ref={mapRef}
          className="flex-1 bg-card rounded-xl border border-border shadow-sm overflow-hidden relative"
          onWheel={(event) => {
            event.preventDefault();
            if (event.deltaY < 0) zoomIn();
            else zoomOut();
          }}
        >
          <div className="absolute inset-0 bg-[#dbe8f2]">
            {visibleMapTiles.map((tile) => (
              <img
                key={`${tile.x}-${tile.y}`}
                src={`https://tile.openstreetmap.org/${mapView.zoom}/${tile.x}/${tile.y}.png`}
                alt=""
                draggable={false}
                className="absolute select-none"
                style={{
                  left: tile.left,
                  top: tile.top,
                  width: mapView.tileSize,
                  height: mapView.tileSize,
                }}
              />
            ))}
          </div>

          {/* Facility pins overlay */}
          <svg
            width="100%"
            height="100%"
            viewBox={`0 0 ${mapView.width} ${mapView.height}`}
            className="absolute inset-0"
          >
            {/* Pins */}
            {projectedPins.map((pin) => {
              const color = getPinColor(pin.bor);
              const isHovered = hoveredPin === pin.id;
              const isSelected2 = selectedPin === pin.id;
              const r = pin.type === "Puskesmas" ? 9 : 12;
              return (
                <g key={pin.id}
                  onMouseEnter={() => setHoveredPin(pin.id)}
                  onMouseLeave={() => setHoveredPin(null)}
                  onClick={() => focusPin(pin)}
                  style={{ cursor: "pointer" }}
                >
                  {/* Shadow */}
                  <circle cx={pin.x} cy={pin.y + 2} r={r} fill="rgba(0,0,0,0.15)" />
                  {/* Pin body */}
                  <circle cx={pin.x} cy={pin.y} r={r} fill={color} stroke="white" strokeWidth="2" opacity={isHovered || isSelected2 ? 1 : 0.9} />
                  {/* Pulse ring for selected */}
                  {isSelected2 && <circle cx={pin.x} cy={pin.y} r={r + 5} fill="none" stroke={color} strokeWidth="2" opacity="0.4" />}
                  {/* Label */}
                  <text x={pin.x} y={pin.y + 4} textAnchor="middle" fontSize="7" fill="white" fontWeight="700" fontFamily={MONO}>
                    {pin.bor}%
                  </text>
                </g>
              );
            })}

            {/* Hover tooltip */}
            {hoveredPin !== null && (() => {
              const pin = projectedPins.find((p) => p.id === hoveredPin);
              if (!pin) return null;
              const color = getPinColor(pin.bor);
              const tx = pin.x + 16;
              const ty = pin.y - 40;
              const clampedX = Math.max(10, Math.min(tx, mapView.width - 160));
              const clampedY = Math.max(10, Math.min(ty, mapView.height - 70));
              return (
                <g>
                  <rect x={clampedX} y={clampedY} width={148} height={60} rx={6} fill="white" stroke="#E2E8F0" strokeWidth="1" filter="drop-shadow(0 2px 8px rgba(0,0,0,0.12))" />
                  <text x={clampedX + 10} y={clampedY + 16} fontSize="9" fontWeight="700" fill="#0F172A" fontFamily={FONT}>{pin.name}</text>
                  <text x={clampedX + 10} y={clampedY + 28} fontSize="8" fill="#64748B" fontFamily={FONT}>{pin.type} Â· {pin.kecamatan}</text>
                  <rect x={clampedX + 10} y={clampedY + 34} width={40} height={14} rx={7} fill={color + "20"} />
                  <text x={clampedX + 30} y={clampedY + 44} textAnchor="middle" fontSize="8" fontWeight="700" fill={color} fontFamily={MONO}>BOR {pin.bor}%</text>
                  <rect x={clampedX + 56} y={clampedY + 34} width={52} height={14} rx={7} fill="#EFF6FF" />
                  <text x={clampedX + 82} y={clampedY + 44} textAnchor="middle" fontSize="8" fill="#1A56DB" fontFamily={FONT}>Lihat Rute â†’</text>
                </g>
              );
            })()}
          </svg>

          {/* Map controls overlay */}
          <div className="absolute top-3 right-3 flex flex-col gap-1">
            <button onClick={zoomIn} className="w-8 h-8 bg-card border border-border rounded-md text-sm font-bold text-foreground hover:bg-accent transition-colors shadow-sm flex items-center justify-center" style={{ fontFamily: MONO }}>+</button>
            <button onClick={zoomOut} className="w-8 h-8 bg-card border border-border rounded-md text-sm font-bold text-foreground hover:bg-accent transition-colors shadow-sm flex items-center justify-center" style={{ fontFamily: MONO }}>-</button>
            <button
              onClick={() => {
                setMapCenter({ lat: MAP_VIEW.centerLat, lng: MAP_VIEW.centerLng });
                setZoom(MAP_VIEW.zoom);
                setSelectedPin(null);
              }}
              className="w-8 h-8 bg-card border border-border rounded-md text-[10px] font-bold text-foreground hover:bg-accent transition-colors shadow-sm flex items-center justify-center"
              style={{ fontFamily: MONO }}
            >
              H
            </button>
          </div>
          {selectedMapPin && selectedFacility && selectedPlace && (
            <div className="absolute top-3 left-3 w-[340px] bg-card border border-border rounded-xl shadow-xl overflow-hidden">
              <div className="h-28 bg-gradient-to-br from-primary/90 via-sky-500 to-emerald-500 relative">
                <button
                  onClick={() => setSelectedPin(null)}
                  className="absolute top-2 right-2 w-7 h-7 rounded-md bg-white/90 text-slate-700 flex items-center justify-center hover:bg-white"
                >
                  <X size={14} />
                </button>
                <div className="absolute left-4 bottom-3 text-white">
                  <div className="text-[10px] uppercase tracking-wide font-semibold opacity-90" style={{ fontFamily: FONT }}>{selectedMapPin.type}</div>
                  <div className="text-sm font-bold leading-tight" style={{ fontFamily: FONT }}>{selectedPlace.photoLabel}</div>
                </div>
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-foreground text-sm" style={{ fontFamily: MONO }}>{selectedPlace.rating.toFixed(1)}</span>
                    <div className="flex">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} size={12} fill={star <= Math.round(selectedPlace.rating) ? "#F59E0B" : "none"} stroke={star <= Math.round(selectedPlace.rating) ? "#F59E0B" : "#CBD5E1"} />
                      ))}
                    </div>
                    <span className="text-xs text-muted-foreground" style={{ fontFamily: FONT }}>({selectedPlace.reviews.toLocaleString("id-ID")})</span>
                  </div>
                  <Badge label={`BOR ${selectedMapPin.bor}%`} bg={getBORStatus(selectedMapPin.bor).bg} text={getBORStatus(selectedMapPin.bor).text} />
                </div>
                <div className="mt-3 space-y-2 text-xs text-muted-foreground" style={{ fontFamily: FONT }}>
                  <div className="flex gap-2"><MapPin size={13} className="mt-0.5 shrink-0 text-primary" /><span>{selectedPlace.address}</span></div>
                  <div className="flex gap-2"><Clock size={13} className="mt-0.5 shrink-0 text-primary" /><span>{selectedPlace.hours}</span></div>
                  <div className="flex gap-2"><Phone size={13} className="mt-0.5 shrink-0 text-primary" /><span>{selectedPlace.phone}</span></div>
                  <div className="flex gap-2"><Bed size={13} className="mt-0.5 shrink-0 text-primary" /><span>{selectedFacility.sisaKapasitas} sisa bed dari {selectedFacility.totalBed} total bed</span></div>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  <a
                    href={selectedPlace.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-white hover:bg-primary/90"
                    style={{ fontFamily: FONT }}
                  >
                    <Route size={13} /> Rute
                  </a>
                  <a
                    href={selectedPlace.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-1.5 rounded-lg border border-border px-3 py-2 text-xs font-semibold text-foreground hover:bg-accent"
                    style={{ fontFamily: FONT }}
                  >
                    <ExternalLink size={13} /> Google Maps
                  </a>
                </div>
              </div>
            </div>
          )}
          <div className="absolute bottom-3 right-3 text-xs text-muted-foreground bg-card/80 px-2 py-1 rounded-md border border-border" style={{ fontFamily: FONT }}>
            Zoom {zoom} · © OpenStreetMap contributors · Kota Balikpapan
          </div>
        </div>
      </div>
    </div>
  );
}

// â”€â”€â”€ PAGE: Layanan â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const SERVICE_CATEGORIES = ["Semua Kategori", "Rawat Jalan", "Rawat Inap", "Darurat", "Penunjang", "Preventif"];
const INT_FILTER = ["Semua Status", "Terintegrasi", "Parsial", "Belum"];

function ServicePage() {
  const [category, setCategory] = useState("Semua Kategori");
  const [intStatus, setIntStatus] = useState("Semua Status");
  const [search, setSearch] = useState("");

  const filtered = medServices.filter((s) => {
    if (category !== "Semua Kategori" && s.category !== category) return false;
    if (intStatus !== "Semua Status" && s.integrated !== intStatus) return false;
    if (search && !s.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const totalServices = medServices.length;
  const integrated = medServices.filter((s) => s.integrated === "Terintegrasi").length;
  const totalQueue = medServices.reduce((s, sv) => s + sv.queue, 0);

  return (
    <div className="flex flex-col gap-5">
      <PageHeader title="Katalog Layanan & Status Antrean Publik" subtitle="Integrasi antrean digital terpusat dari ePuskesmas / SIMRS â€” pemantauan lintas aplikasi tanpa berpindah platform" />

      {/* Stats */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: "Total Layanan", value: totalServices, color: "#1A56DB", icon: Stethoscope },
          { label: "Terintegrasi SATUSEHAT", value: integrated, color: "#059669", icon: ShieldCheck },
          { label: "Total Antrean Aktif", value: totalQueue, color: "#D97706", icon: Users },
          { label: "Avg. Waktu Tunggu", value: "32 mnt", color: "#7C3AED", icon: Clock },
        ].map(({ label, value, color, icon: Icon }) => (
          <div key={label} className="bg-card rounded-xl border border-border shadow-sm p-4 flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: color + "15" }}>
              <Icon size={16} style={{ color }} />
            </div>
            <div>
              <div className="text-xl font-bold" style={{ fontFamily: MONO, color }}>{value}</div>
              <div className="text-xs text-muted-foreground" style={{ fontFamily: FONT }}>{label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 flex-wrap">
        <Dropdown label="Kategori" options={SERVICE_CATEGORIES} value={category} onChange={setCategory} />
        <Dropdown label="Integrasi" options={INT_FILTER} value={intStatus} onChange={setIntStatus} />
        <div className="flex items-center gap-2 bg-card border border-border rounded-lg px-3 py-2 w-52 shadow-sm">
          <Search size={13} className="text-muted-foreground shrink-0" />
          <input type="text" placeholder="Cari layanan..." value={search} onChange={(e) => setSearch(e.target.value)} className="bg-transparent border-none outline-none text-xs text-foreground placeholder:text-muted-foreground w-full" style={{ fontFamily: FONT }} />
        </div>
        <span className="text-xs text-muted-foreground ml-auto" style={{ fontFamily: FONT }}>{filtered.length} layanan</span>
      </div>

      {/* Table */}
      <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
        <table className="w-full text-xs">
          <thead>
            <tr className="bg-muted/50 border-b border-border">
              {["No", "Nama Layanan", "Kategori", "Tersedia Di", "Status Antrean Saat Ini", "Waktu Tunggu", "Integrasi SATUSEHAT", "Biaya"].map((col) => (
                <th key={col} className="text-left px-4 py-3 font-semibold text-muted-foreground uppercase tracking-wide whitespace-nowrap" style={{ fontFamily: FONT, fontSize: "10px" }}>{col}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan={8} className="text-center py-10 text-muted-foreground" style={{ fontFamily: FONT }}>Tidak ada layanan ditemukan</td></tr>
            ) : filtered.map((sv, idx) => {
              const intSt = getIntStyle(sv.integrated);
              const queueColor = sv.queue > 20 ? "#DC2626" : sv.queue > 10 ? "#D97706" : "#059669";
              const waitColor = sv.waitMinutes > 40 ? "#DC2626" : sv.waitMinutes > 20 ? "#D97706" : "#059669";
              const IntIcon = intSt.icon;
              return (
                <tr key={sv.id} className="border-b border-border last:border-0 hover:bg-accent/30 transition-colors">
                  <td className="px-4 py-3.5 text-muted-foreground" style={{ fontFamily: MONO }}>{idx + 1}</td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 bg-primary/10">
                        <sv.icon size={13} className="text-primary" />
                      </div>
                      <span className="font-semibold text-foreground" style={{ fontFamily: FONT }}>{sv.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <Badge label={sv.category} bg="bg-slate-100" text="text-slate-600" />
                  </td>
                  <td className="px-4 py-3.5 max-w-[160px]">
                    <div className="flex flex-wrap gap-1">
                      {sv.facilities.slice(0, 2).map((f) => (
                        <span key={f} className="inline-block px-1.5 py-0.5 bg-blue-50 text-blue-700 rounded text-xs truncate max-w-[130px]" style={{ fontFamily: FONT, fontSize: "10px" }}>{f}</span>
                      ))}
                      {sv.facilities.length > 2 && (
                        <span className="inline-block px-1.5 py-0.5 bg-muted text-muted-foreground rounded text-xs" style={{ fontFamily: FONT, fontSize: "10px" }}>+{sv.facilities.length - 2} lainnya</span>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    {sv.waitMinutes === 0 ? (
                      <span className="flex items-center gap-1.5 text-xs font-medium text-red-600" style={{ fontFamily: FONT }}>
                        <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse inline-block" />
                        Darurat â€” Langsung Masuk
                      </span>
                    ) : (
                      <div className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full animate-pulse inline-block" style={{ backgroundColor: queueColor }} />
                        <span style={{ fontFamily: MONO, color: queueColor, fontWeight: 700 }}>{sv.queue}</span>
                        <span className="text-muted-foreground" style={{ fontFamily: FONT }}>antrean aktif</span>
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3.5">
                    {sv.waitMinutes === 0 ? (
                      <span className="text-xs text-muted-foreground" style={{ fontFamily: FONT }}>â€”</span>
                    ) : (
                      <span className="font-semibold" style={{ fontFamily: MONO, color: waitColor }}>~{sv.waitMinutes} mnt</span>
                    )}
                  </td>
                  <td className="px-4 py-3.5">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${intSt.bg} ${intSt.text}`} style={{ fontFamily: FONT }}>
                      <IntIcon size={10} />
                      {sv.integrated}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-muted-foreground whitespace-nowrap" style={{ fontFamily: FONT, fontSize: "10px" }}>{sv.avgCost}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Integration summary bar */}
      <div className="bg-card rounded-xl border border-border shadow-sm p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="text-xs font-semibold text-foreground" style={{ fontFamily: FONT }}>Progres Integrasi SATUSEHAT â€” Layanan Aktif</div>
          <span className="text-xs text-muted-foreground" style={{ fontFamily: FONT }}>
            <span className="font-mono font-bold text-emerald-600" style={{ fontFamily: MONO }}>{integrated}</span> / {totalServices} terintegrasi penuh
          </span>
        </div>
        <div className="flex rounded-full overflow-hidden h-3">
          {[
            { label: "Terintegrasi", count: integrated, color: "#059669" },
            { label: "Parsial", count: medServices.filter((s) => s.integrated === "Parsial").length, color: "#D97706" },
            { label: "Belum", count: medServices.filter((s) => s.integrated === "Belum").length, color: "#DC2626" },
          ].map(({ label, count, color }) => (
            <div key={label} style={{ width: `${(count / totalServices) * 100}%`, backgroundColor: color }} title={`${label}: ${count}`} />
          ))}
        </div>
        <div className="flex items-center gap-4 mt-2">
          {[
            { label: "Terintegrasi", count: integrated, color: "#059669" },
            { label: "Parsial", count: medServices.filter((s) => s.integrated === "Parsial").length, color: "#D97706" },
            { label: "Belum Terintegrasi", count: medServices.filter((s) => s.integrated === "Belum").length, color: "#DC2626" },
          ].map(({ label, count, color }) => (
            <div key={label} className="flex items-center gap-1.5 text-xs text-muted-foreground" style={{ fontFamily: FONT }}>
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
              {label}: <span className="font-mono font-bold ml-0.5" style={{ color, fontFamily: MONO }}>{count}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// â”€â”€â”€ Sidebar â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "doctors", label: "Dokter", icon: Users },
  { id: "locations", label: "Lokasi", icon: MapPin },
  { id: "services", label: "Layanan", icon: Stethoscope },
];

function Sidebar({ active, setActive }: { active: string; setActive: (id: string) => void }) {
  return (
    <aside className="w-[200px] shrink-0 bg-card border-r border-border flex flex-col py-6 px-3 gap-1">
      {navItems.map(({ id, label, icon: Icon }) => {
        const isActive = active === id;
        return (
          <button
            key={id}
            onClick={() => setActive(id)}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${isActive ? "bg-primary text-white shadow-sm" : "text-muted-foreground hover:bg-accent hover:text-foreground"}`}
            style={{ fontFamily: FONT }}
          >
            <Icon size={16} />
            {label}
          </button>
        );
      })}
      <div className="mt-auto pt-6 px-3 border-t border-border">
        <div className="text-xs text-muted-foreground mb-1 font-medium" style={{ fontFamily: FONT }}>Last Updated</div>
        <div className="text-xs font-mono text-foreground" style={{ fontFamily: MONO }}>16 Jun 2026, 08:42</div>
        <div className="flex items-center gap-1.5 mt-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse inline-block" />
          <span className="text-xs text-emerald-600 font-medium" style={{ fontFamily: FONT }}>Live</span>
        </div>
      </div>
    </aside>
  );
}

// â”€â”€â”€ Header â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const navLinks = ["Beranda", "Profil", "Layanan Kesehatan", "Real-Time BOR", "Antrean Online", "Data Interaktif", "Peta"];

function Header({ activeView, setActiveView }: { activeView: "citizen" | "gov"; setActiveView: (v: "citizen" | "gov") => void }) {
  return (
    <header className="h-14 bg-card border-b border-border flex items-center px-4 gap-4 shrink-0 shadow-sm z-10">
      <div className="flex items-center gap-2.5 shrink-0">
        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M12 2L2 7l10 5 10-5-10-5z" fill="white" fillOpacity="0.9" />
            <path d="M2 17l10 5 10-5M2 12l10 5 10-5" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>
        <div>
          <div className="text-xs font-bold leading-none text-foreground" style={{ fontFamily: FONT }}>Balikpapan</div>
          <div className="text-xs text-primary font-semibold leading-tight" style={{ fontFamily: FONT }}>Smart City</div>
        </div>
      </div>
      <nav className="hidden lg:flex items-center gap-1 ml-2">
        {navLinks.map((link) => (
          <button key={link} className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors ${link === "Real-Time BOR" ? "bg-accent text-primary" : "text-muted-foreground hover:text-foreground hover:bg-accent"}`} style={{ fontFamily: FONT }}>{link}</button>
        ))}
      </nav>
      <div className="ml-auto flex items-center gap-2">
        <div className="flex items-center bg-muted rounded-lg p-0.5 gap-0.5">
          <button onClick={() => setActiveView("citizen")} className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-all ${activeView === "citizen" ? "bg-card shadow-sm text-primary" : "text-muted-foreground hover:text-foreground"}`} style={{ fontFamily: FONT }}>
            <Globe size={12} />Citizen
          </button>
          <button onClick={() => setActiveView("gov")} className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-all ${activeView === "gov" ? "bg-card shadow-sm text-primary" : "text-muted-foreground hover:text-foreground"}`} style={{ fontFamily: FONT }}>
            <Lock size={12} />Gov View
          </button>
        </div>
        <button className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:bg-accent hover:text-foreground transition-colors"><Search size={15} /></button>
        <button className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:bg-accent hover:text-foreground transition-colors relative">
          <Bell size={15} /><span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full" />
        </button>
        <button className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:bg-accent hover:text-foreground transition-colors"><Settings size={15} /></button>
        <button className="flex items-center gap-1.5 px-3 py-1.5 bg-primary text-white rounded-lg text-xs font-semibold hover:bg-primary/90 transition-colors" style={{ fontFamily: FONT }}>
          <LogIn size={13} />Login
        </button>
      </div>
    </header>
  );
}

// â”€â”€â”€ Root App â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
export default function App() {
  const [activeView, setActiveView] = useState<"citizen" | "gov">("citizen");
  const [activeNav, setActiveNav] = useState("dashboard");

  return (
    <div className="h-screen flex flex-col overflow-hidden" style={{ fontFamily: FONT, backgroundColor: "var(--background)" }}>
      <Header activeView={activeView} setActiveView={setActiveView} />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar active={activeNav} setActive={setActiveNav} />
        <main className="flex-1 overflow-y-auto p-5">
          {activeNav === "dashboard" && <DashboardPage activeView={activeView} />}
          {activeNav === "doctors" && <DoctorPage />}
          {activeNav === "locations" && <LocationPage />}
          {activeNav === "services" && <ServicePage />}
        </main>
      </div>
    </div>
  );
}


