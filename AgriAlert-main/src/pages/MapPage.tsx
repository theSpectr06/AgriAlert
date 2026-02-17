import { OutbreakMap } from '@/sections/OutbreakMap';
import { AlertBanner } from '@/sections/AlertBanner';
import type { Outbreak } from '@/types';

interface MapPageProps {
  outbreaks: Outbreak[];
  userLocation: { lat: number; lng: number; name: string };
  selectedDiseaseFilter: string;
  dismissedAlerts: number[];
  onFilterChange: (filter: string) => void;
  onDismissAlert: (outbreakId: number) => void;
}

export function MapPage({
  outbreaks,
  userLocation,
  selectedDiseaseFilter,
  dismissedAlerts,
  onFilterChange,
  onDismissAlert,
}: MapPageProps) {
  // Check if there are nearby active outbreaks for alert banner
  const showAlertBanner = outbreaks.some(
    o => 
      o.status === 'active' && 
      !dismissedAlerts.includes(o.id)
  );

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      {/* Alert Banner */}
      {showAlertBanner && (
        <AlertBanner
          outbreaks={outbreaks}
          userLocation={userLocation}
          dismissedAlerts={dismissedAlerts}
          onDismiss={onDismissAlert}
          onViewDetails={() => {}}
        />
      )}
      
      {/* Map Section */}
      <OutbreakMap
        outbreaks={outbreaks}
        userLocation={userLocation}
        selectedFilter={selectedDiseaseFilter}
        onFilterChange={onFilterChange}
      />
    </div>
  );
}
