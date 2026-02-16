// AgriAlert Types

export type DiseaseType = 'livestock' | 'crop';
export type OutbreakStatus = 'active' | 'recent' | 'resolved';
export type UserRole = 'farmer' | 'vet' | 'official' | 'other';

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface ReportedBy {
  name: string;
  role: UserRole;
  contact: string;
}

export interface AffectedCount {
  animals: number | null;
  area: number | null; // in acres for crops
}

export interface Outbreak {
  id: number;
  disease: string;
  diseaseType: DiseaseType;
  location: string;
  coordinates: Coordinates;
  dateReported: string;
  reportedBy: ReportedBy;
  affectedCount: AffectedCount;
  symptoms: string;
  status: OutbreakStatus;
  verifiedBy: string | null;
  caseId: string;
  photos?: string[];
  actionsTaken?: string;
}

export interface User {
  phone: string;
  password: string;
  role: UserRole;
  name: string;
  email?: string;
  location?: string;
}

export interface ReportFormData {
  name: string;
  contact: string;
  location: string;
  coordinates?: Coordinates;
  diseaseType: string;
  affectedType: 'pigs' | 'cattle' | 'poultry' | 'crops';
  affectedCount: number;
  dateNoticed: string;
  description: string;
  photos: File[];
  vetConsulted: 'yes' | 'no' | 'scheduled';
}

export interface DiseaseInfo {
  id: string;
  name: string;
  type: DiseaseType;
  icon: string;
  symptoms: string[];
  prevention: string[];
  description: string;
  emergencyContact: string;
}

export interface TrendData {
  date: string;
  cases: number;
}
