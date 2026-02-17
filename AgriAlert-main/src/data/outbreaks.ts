import type { Outbreak, DiseaseInfo, TrendData, User } from '@/types';

export const outbreaks: Outbreak[] = [
  {
    id: 1,
    disease: "African Swine Fever",
    diseaseType: "livestock",
    location: "Ollur Panchayat",
    coordinates: { lat: 10.5276, lng: 76.2144 },
    dateReported: "2026-02-10",
    reportedBy: { name: "Ramesh Kumar", role: "farmer", contact: "9876543210" },
    affectedCount: { animals: 45, area: null },
    symptoms: "High fever, loss of appetite, blue skin discoloration",
    status: "active",
    verifiedBy: "Dr. Suma Menon",
    caseId: "ASF-THR-001"
  },
  {
    id: 2,
    disease: "Foot and Mouth Disease",
    diseaseType: "livestock",
    location: "Pavaratty",
    coordinates: { lat: 10.4532, lng: 76.1847 },
    dateReported: "2026-02-08",
    reportedBy: { name: "Suresh M", role: "farmer", contact: "9876543211" },
    affectedCount: { animals: 12, area: null },
    symptoms: "Blisters in mouth and hooves, excessive salivation",
    status: "active",
    verifiedBy: "Dr. Rajesh Kumar",
    caseId: "FMD-THR-002"
  },
  {
    id: 3,
    disease: "Fall Armyworm",
    diseaseType: "crop",
    location: "Kuriachira",
    coordinates: { lat: 10.5189, lng: 76.2067 },
    dateReported: "2026-02-05",
    reportedBy: { name: "Biju Thomas", role: "farmer", contact: "9876543212" },
    affectedCount: { animals: null, area: 15 },
    symptoms: "Larvae damaging maize crop leaves, irregular holes",
    status: "active",
    verifiedBy: "Agricultural Officer Vineeth",
    caseId: "FAW-THR-003"
  },
  {
    id: 4,
    disease: "African Swine Fever",
    diseaseType: "livestock",
    location: "Aranattukara",
    coordinates: { lat: 10.5123, lng: 76.2234 },
    dateReported: "2026-01-28",
    reportedBy: { name: "Sreekumar P", role: "farmer", contact: "9876543213" },
    affectedCount: { animals: 23, area: null },
    symptoms: "High fever, weakness, respiratory distress",
    status: "recent",
    verifiedBy: "Dr. Suma Menon",
    caseId: "ASF-THR-004"
  },
  {
    id: 5,
    disease: "Lumpy Skin Disease",
    diseaseType: "livestock",
    location: "Koratty",
    coordinates: { lat: 10.4234, lng: 76.2978 },
    dateReported: "2026-02-12",
    reportedBy: { name: "Anitha Devi", role: "farmer", contact: "9876543214" },
    affectedCount: { animals: 8, area: null },
    symptoms: "Skin nodules, reduced milk production, fever",
    status: "active",
    verifiedBy: null,
    caseId: "LSD-THR-005"
  },
  {
    id: 6,
    disease: "Fall Armyworm",
    diseaseType: "crop",
    location: "Chalakudy",
    coordinates: { lat: 10.3089, lng: 76.3300 },
    dateReported: "2026-02-07",
    reportedBy: { name: "Pradeep Kumar", role: "farmer", contact: "9876543215" },
    affectedCount: { animals: null, area: 22 },
    symptoms: "Severe defoliation in maize fields",
    status: "active",
    verifiedBy: "Agricultural Officer Bindhu",
    caseId: "FAW-THR-006"
  },
  {
    id: 7,
    disease: "Foot and Mouth Disease",
    diseaseType: "livestock",
    location: "Irinjalakuda",
    coordinates: { lat: 10.3464, lng: 76.2139 },
    dateReported: "2026-01-25",
    reportedBy: { name: "Mohanan K", role: "farmer", contact: "9876543216" },
    affectedCount: { animals: 18, area: null },
    symptoms: "Mouth blisters, lameness, drooling",
    status: "recent",
    verifiedBy: "Dr. Rajesh Kumar",
    caseId: "FMD-THR-007"
  },
  {
    id: 8,
    disease: "African Swine Fever",
    diseaseType: "livestock",
    location: "Kodungallur",
    coordinates: { lat: 10.2265, lng: 76.1989 },
    dateReported: "2026-02-11",
    reportedBy: { name: "Joseph Mathew", role: "farmer", contact: "9876543217" },
    affectedCount: { animals: 34, area: null },
    symptoms: "Sudden deaths, high fever, loss of appetite",
    status: "active",
    verifiedBy: "Dr. Suma Menon",
    caseId: "ASF-THR-008"
  },
  {
    id: 9,
    disease: "Blast Disease",
    diseaseType: "crop",
    location: "Chavakkad",
    coordinates: { lat: 10.5833, lng: 76.0167 },
    dateReported: "2026-02-09",
    reportedBy: { name: "Rajendran Nair", role: "farmer", contact: "9876543218" },
    affectedCount: { animals: null, area: 30 },
    symptoms: "Diamond-shaped lesions on rice leaves",
    status: "active",
    verifiedBy: "Agricultural Officer Manoj",
    caseId: "BLS-THR-009"
  },
  {
    id: 10,
    disease: "Lumpy Skin Disease",
    diseaseType: "livestock",
    location: "Guruvayur",
    coordinates: { lat: 10.5959, lng: 76.0395 },
    dateReported: "2026-01-30",
    reportedBy: { name: "Krishnan Nambiar", role: "farmer", contact: "9876543219" },
    affectedCount: { animals: 15, area: null },
    symptoms: "Skin nodules, fever, reduced activity",
    status: "recent",
    verifiedBy: "Dr. Meera Das",
    caseId: "LSD-THR-010"
  },
  {
    id: 11,
    disease: "African Swine Fever",
    diseaseType: "livestock",
    location: "Cheruthuruthy",
    coordinates: { lat: 10.5167, lng: 76.3333 },
    dateReported: "2026-01-20",
    reportedBy: { name: "Unnikrishnan P", role: "farmer", contact: "9876543220" },
    affectedCount: { animals: 29, area: null },
    symptoms: "High mortality, respiratory problems",
    status: "resolved",
    verifiedBy: "Dr. Suma Menon",
    caseId: "ASF-THR-011"
  },
  {
    id: 12,
    disease: "Fall Armyworm",
    diseaseType: "crop",
    location: "Wadakkanchery",
    coordinates: { lat: 10.6167, lng: 76.2667 },
    dateReported: "2026-02-13",
    reportedBy: { name: "Sathyan Kumar", role: "farmer", contact: "9876543221" },
    affectedCount: { animals: null, area: 18 },
    symptoms: "Young larvae feeding on maize",
    status: "active",
    verifiedBy: null,
    caseId: "FAW-THR-012"
  },
  {
    id: 13,
    disease: "Foot and Mouth Disease",
    diseaseType: "livestock",
    location: "Thrissur East",
    coordinates: { lat: 10.5200, lng: 76.2200 },
    dateReported: "2026-02-06",
    reportedBy: { name: "Vinod Sharma", role: "vet", contact: "9876543222" },
    affectedCount: { animals: 9, area: null },
    symptoms: "Hoof blisters, fever, reduced mobility",
    status: "active",
    verifiedBy: "Dr. Rajesh Kumar",
    caseId: "FMD-THR-013"
  },
  {
    id: 14,
    disease: "Bacterial Wilt",
    diseaseType: "crop",
    location: "Puzhakkal",
    coordinates: { lat: 10.5400, lng: 76.2100 },
    dateReported: "2026-02-04",
    reportedBy: { name: "Radhakrishnan", role: "farmer", contact: "9876543223" },
    affectedCount: { animals: null, area: 12 },
    symptoms: "Wilting of banana plants, yellowing",
    status: "active",
    verifiedBy: "Agricultural Officer Vineeth",
    caseId: "BW-THR-014"
  },
  {
    id: 15,
    disease: "African Swine Fever",
    diseaseType: "livestock",
    location: "Viyyur",
    coordinates: { lat: 10.5650, lng: 76.2350 },
    dateReported: "2026-02-14",
    reportedBy: { name: "Mathew Thomas", role: "farmer", contact: "9876543224" },
    affectedCount: { animals: 38, area: null },
    symptoms: "Sudden death, high fever, hemorrhaging",
    status: "active",
    verifiedBy: null,
    caseId: "ASF-THR-015"
  }
];

export const diseaseInfo: DiseaseInfo[] = [
  {
    id: "asf",
    name: "African Swine Fever",
    type: "livestock",
    icon: "🐷",
    description: "A highly contagious viral disease affecting domestic and wild pigs. It is not a threat to human health but has devastating economic impact on pig farming.",
    symptoms: [
      "High fever (40.5-42°C)",
      "Loss of appetite and weakness",
      "Blue/purple skin discoloration",
      "Vomiting and diarrhea",
      "High mortality rate (up to 100%)"
    ],
    prevention: [
      "Maintain strict biosecurity measures",
      "Avoid feeding kitchen waste to pigs",
      "Isolate sick animals immediately",
      "Report to veterinary authorities promptly",
      "Control wild pig populations"
    ],
    emergencyContact: "1800-425-1801 (Animal Husbandry Helpline)"
  },
  {
    id: "fmd",
    name: "Foot and Mouth Disease",
    type: "livestock",
    icon: "🐄",
    description: "A highly contagious viral disease affecting cloven-hoofed animals including cattle, pigs, sheep, and goats.",
    symptoms: [
      "Blisters in mouth and on hooves",
      "Excessive salivation and drooling",
      "Lameness and reluctance to move",
      "Fever and loss of appetite",
      "Reduced milk production"
    ],
    prevention: [
      "Regular vaccination of livestock",
      "Quarantine new animals before introduction",
      "Maintain clean and dry housing",
      "Restrict movement of animals during outbreaks",
      "Proper disposal of infected material"
    ],
    emergencyContact: "1800-425-1801 (Animal Husbandry Helpline)"
  },
  {
    id: "faw",
    name: "Fall Armyworm",
    type: "crop",
    icon: "🌽",
    description: "A destructive pest that primarily affects maize crops but can also damage other crops like rice, sorghum, and sugarcane.",
    symptoms: [
      "Irregular holes in leaves",
      "Larvae in leaf whorls",
      "Severe defoliation of plants",
      "Damaged corn ears",
      "Frass (insect excrement) in whorls"
    ],
    prevention: [
      "Regular field monitoring and scouting",
      "Early planting to avoid peak pest populations",
      "Use of pheromone traps for monitoring",
      "Biological control using natural enemies",
      "Targeted application of approved insecticides"
    ],
    emergencyContact: "1800-180-1551 (Kisan Call Center)"
  }
];

export const trendData: TrendData[] = [
  { date: "Jan 15", cases: 2 },
  { date: "Jan 18", cases: 3 },
  { date: "Jan 21", cases: 1 },
  { date: "Jan 24", cases: 4 },
  { date: "Jan 27", cases: 2 },
  { date: "Jan 30", cases: 3 },
  { date: "Feb 2", cases: 5 },
  { date: "Feb 5", cases: 2 },
  { date: "Feb 8", cases: 4 },
  { date: "Feb 11", cases: 3 },
  { date: "Feb 14", cases: 6 }
];

export const testUsers: User[] = [
  { phone: "9876543210", password: "farmer123", role: "farmer", name: "Ramesh Kumar" },
  { phone: "9876543211", password: "vet123", role: "vet", name: "Dr. Suma Menon" }
];

// User location (hardcoded for prototype - Thrissur town center)
export const userLocation: { lat: number; lng: number; name: string } = {
  lat: 10.5276,
  lng: 76.2144,
  name: "Thrissur Town Center"
};

// Disease options for form
export const diseaseOptions = [
  { value: "african-swine-fever", label: "African Swine Fever" },
  { value: "foot-and-mouth", label: "Foot and Mouth Disease" },
  { value: "fall-armyworm", label: "Fall Armyworm (Crop Pest)" },
  { value: "lumpy-skin", label: "Lumpy Skin Disease" },
  { value: "blast-disease", label: "Blast Disease (Rice)" },
  { value: "bacterial-wilt", label: "Bacterial Wilt" },
  { value: "other", label: "Other" }
];
