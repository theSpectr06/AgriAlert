import { useState, useCallback } from 'react';
import type { Outbreak, User, ReportFormData } from '@/types';
import { outbreaks as initialOutbreaks, userLocation } from '@/data/outbreaks';
import { generateCaseId, calculateDistance } from '@/lib/utils';

export interface AppState {
  // Data
  outbreaks: Outbreak[];
  userLocation: typeof userLocation;
  
  // User state
  currentUser: User | null;
  isLoggedIn: boolean;
  
  // UI state
  selectedDiseaseFilter: string;
  showAlertBanner: boolean;
  dismissedAlerts: number[];
  
  // Actions
  login: (phone: string, password: string) => boolean;
  logout: () => void;
  addOutbreak: (data: ReportFormData) => Outbreak;
  setDiseaseFilter: (filter: string) => void;
  dismissAlert: (outbreakId: number) => void;
  getNearbyOutbreaks: (maxDistanceKm: number) => Outbreak[];
  getFilteredOutbreaks: () => Outbreak[];
}

export function useAppState(): AppState {
  const [outbreaks, setOutbreaks] = useState<Outbreak[]>(initialOutbreaks);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [selectedDiseaseFilter, setSelectedDiseaseFilter] = useState<string>('all');
  const [dismissedAlerts, setDismissedAlerts] = useState<number[]>([]);

  const isLoggedIn = currentUser !== null;

  // Check if there are any active outbreaks within 10km that haven't been dismissed
  const nearbyActiveOutbreaks = outbreaks.filter(
    o => 
      o.status === 'active' && 
      !dismissedAlerts.includes(o.id) &&
      calculateDistance(userLocation, o.coordinates) <= 10
  );
  const showAlertBanner = nearbyActiveOutbreaks.length > 0;

  const login = useCallback((phone: string, password: string): boolean => {
    // For prototype, use hardcoded credentials
    if (phone === '9876543210' && password === 'farmer123') {
      setCurrentUser({
        phone: '9876543210',
        password: '',
        role: 'farmer',
        name: 'Ramesh Kumar'
      });
      return true;
    }
    if (phone === '9876543211' && password === 'vet123') {
      setCurrentUser({
        phone: '9876543211',
        password: '',
        role: 'vet',
        name: 'Dr. Suma Menon'
      });
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    setCurrentUser(null);
  }, []);

  const addOutbreak = useCallback((data: ReportFormData): Outbreak => {
    const diseaseNames: Record<string, string> = {
      'african-swine-fever': 'African Swine Fever',
      'foot-and-mouth': 'Foot and Mouth Disease',
      'fall-armyworm': 'Fall Armyworm',
      'lumpy-skin': 'Lumpy Skin Disease',
      'blast-disease': 'Blast Disease',
      'bacterial-wilt': 'Bacterial Wilt',
      'other': 'Other Disease'
    };

    const newOutbreak: Outbreak = {
      id: outbreaks.length + 1,
      disease: diseaseNames[data.diseaseType] || 'Unknown Disease',
      diseaseType: data.affectedType === 'crops' ? 'crop' : 'livestock',
      location: data.location,
      coordinates: data.coordinates || { 
        lat: userLocation.lat + (Math.random() - 0.5) * 0.1,
        lng: userLocation.lng + (Math.random() - 0.5) * 0.1
      },
      dateReported: new Date().toISOString().split('T')[0],
      reportedBy: {
        name: data.name,
        role: 'farmer',
        contact: data.contact
      },
      affectedCount: {
        animals: data.affectedType === 'crops' ? null : data.affectedCount,
        area: data.affectedType === 'crops' ? data.affectedCount : null
      },
      symptoms: data.description,
      status: 'active',
      verifiedBy: null,
      caseId: generateCaseId(diseaseNames[data.diseaseType] || 'Unknown')
    };

    setOutbreaks(prev => [newOutbreak, ...prev]);
    return newOutbreak;
  }, [outbreaks.length]);

  const setDiseaseFilter = useCallback((filter: string) => {
    setSelectedDiseaseFilter(filter);
  }, []);

  const dismissAlert = useCallback((outbreakId: number) => {
    setDismissedAlerts(prev => [...prev, outbreakId]);
  }, []);

  const getNearbyOutbreaks = useCallback((maxDistanceKm: number): Outbreak[] => {
    return outbreaks.filter(o => 
      calculateDistance(userLocation, o.coordinates) <= maxDistanceKm
    );
  }, [outbreaks]);

  const getFilteredOutbreaks = useCallback((): Outbreak[] => {
    if (selectedDiseaseFilter === 'all') {
      return outbreaks;
    }
    return outbreaks.filter(o => {
      const diseaseKey = o.disease.toLowerCase().replace(/\s+/g, '-');
      return diseaseKey.includes(selectedDiseaseFilter);
    });
  }, [outbreaks, selectedDiseaseFilter]);

  return {
    outbreaks,
    userLocation,
    currentUser,
    isLoggedIn,
    selectedDiseaseFilter,
    showAlertBanner,
    dismissedAlerts,
    login,
    logout,
    addOutbreak,
    setDiseaseFilter,
    dismissAlert,
    getNearbyOutbreaks,
    getFilteredOutbreaks
  };
}
