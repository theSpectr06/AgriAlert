import { useState, useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { Search, Filter, Info, Navigation } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useTranslation } from '@/hooks/useTranslation';
import type { Outbreak } from '@/types';
import { calculateDistance, formatDate, getStatusColor } from '@/lib/utils';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix Leaflet default marker icons
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

interface OutbreakMapProps {
  outbreaks: Outbreak[];
  userLocation: { lat: number; lng: number; name: string };
  selectedFilter: string;
  onFilterChange: (filter: string) => void;
}

// Custom marker icons
const createCustomIcon = (status: string) => {
  const color = getStatusColor(status);
  return L.divIcon({
    className: 'custom-marker',
    html: `
      <div style="
        width: 24px;
        height: 24px;
        background-color: ${color};
        border: 3px solid white;
        border-radius: 50%;
        box-shadow: 0 2px 6px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        justify-content: center;
      "></div>
    `,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
    popupAnchor: [0, -12],
  });
};

// Map controller component for programmatic map control
function MapController({ selectedOutbreak }: { selectedOutbreak: Outbreak | null }) {
  const map = useMap();

  if (selectedOutbreak) {
    map.flyTo(
      [selectedOutbreak.coordinates.lat, selectedOutbreak.coordinates.lng],
      14,
      { duration: 1 }
    );
  }

  return null;
}

export function OutbreakMap({
  outbreaks,
  userLocation,
  selectedFilter,
  onFilterChange
}: OutbreakMapProps) {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOutbreak, setSelectedOutbreak] = useState<Outbreak | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  // Filter options
  const filterOptions = [
    { value: 'all', label: t('outbreakMap.filterAll'), color: 'bg-gray-500' },
    { value: 'african-swine-fever', label: t('outbreakMap.filterASF'), color: 'bg-red-500' },
    { value: 'foot-and-mouth', label: t('outbreakMap.filterFMD'), color: 'bg-orange-500' },
    { value: 'fall-armyworm', label: t('outbreakMap.filterFallArmyworm'), color: 'bg-yellow-500' },
    { value: 'other', label: t('outbreakMap.filterOther'), color: 'bg-teal-500' },
  ];

  // Filter outbreaks based on selection
  const filteredOutbreaks = useMemo(() => {
    let filtered = outbreaks;

    if (selectedFilter !== 'all') {
      filtered = filtered.filter(o => {
        const diseaseKey = o.disease.toLowerCase().replace(/\s+/g, '-');
        return diseaseKey.includes(selectedFilter);
      });
    }

    if (searchQuery.trim()) {
      filtered = filtered.filter(o =>
        o.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        o.disease.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered;
  }, [outbreaks, selectedFilter, searchQuery]);

  // Count by status
  const activeCount = outbreaks.filter(o => o.status === 'active').length;
  const recentCount = outbreaks.filter(o => o.status === 'recent').length;
  const resolvedCount = outbreaks.filter(o => o.status === 'resolved').length;

  const handleViewDetails = (outbreak: Outbreak) => {
    setSelectedOutbreak(outbreak);
    setShowDetailsModal(true);
  };

  const handleGetDirections = (outbreak: Outbreak) => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${outbreak.coordinates.lat},${outbreak.coordinates.lng}`;
    window.open(url, '_blank');
  };

  return (
    <section id="map" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            {t('outbreakMap.title')}
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {t('outbreakMap.subtitle')}
          </p>
        </div>

        {/* Map Controls */}
        <div className="bg-white rounded-xl shadow-md p-4 mb-4">
          {/* Filter Buttons */}
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <Filter className="h-4 w-4 text-gray-500 mr-1" />
            <span className="text-sm font-medium text-gray-700 mr-2">{t('outbreakMap.filterByDisease')}:</span>
            {filterOptions.map((option) => (
              <Button
                key={option.value}
                onClick={() => onFilterChange(option.value)}
                variant={selectedFilter === option.value ? 'default' : 'outline'}
                size="sm"
                className={`rounded-full text-xs ${selectedFilter === option.value
                  ? 'bg-[#1F4788] text-white'
                  : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                  }`}
              >
                {option.label}
              </Button>
            ))}
          </div>

          {/* Search */}
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder={t('outbreakMap.searchPlaceholder')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="bg-white rounded-xl shadow-md p-3 mb-4">
          <div className="flex flex-wrap items-center gap-4 text-sm">
            <span className="font-medium text-gray-700">{t('outbreakMap.legend')}:</span>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-red-500 border-2 border-white shadow"></div>
              <span>{t('outbreakMap.active')} ({activeCount})</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-yellow-500 border-2 border-white shadow"></div>
              <span>{t('outbreakMap.recent')} ({recentCount})</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-green-500 border-2 border-white shadow"></div>
              <span>{t('outbreakMap.resolved')} ({resolvedCount})</span>
            </div>
          </div>
        </div>

        {/* Map Container */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="h-[500px] md:h-[600px]">
            <MapContainer
              center={[userLocation.lat, userLocation.lng]}
              zoom={11}
              scrollWheelZoom={true}
              className="h-full w-full"
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              {/* User Location Marker */}
              <Marker
                position={[userLocation.lat, userLocation.lng]}
                icon={L.divIcon({
                  className: 'user-location-marker',
                  html: `
                    <div style="
                      width: 16px;
                      height: 16px;
                      background-color: #3B82F6;
                      border: 3px solid white;
                      border-radius: 50%;
                      box-shadow: 0 2px 6px rgba(0,0,0,0.3);
                    "></div>
                  `,
                  iconSize: [16, 16],
                  iconAnchor: [8, 8],
                })}
              >
                <Popup>
                  <div className="text-sm">
                    <p className="font-semibold">{t('outbreakMap.yourLocation')}</p>
                    <p className="text-gray-600">{userLocation.name}</p>
                  </div>
                </Popup>
              </Marker>

              {/* Outbreak Markers */}
              {filteredOutbreaks.map((outbreak) => (
                <Marker
                  key={outbreak.id}
                  position={[outbreak.coordinates.lat, outbreak.coordinates.lng]}
                  icon={createCustomIcon(outbreak.status)}
                  eventHandlers={{
                    click: () => setSelectedOutbreak(outbreak),
                  }}
                >
                  <Popup>
                    <div className="min-w-[200px]">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xl">
                          {outbreak.diseaseType === 'livestock' ? '🐷' : '🌾'}
                        </span>
                        <h3 className="font-bold text-gray-900">{outbreak.disease}</h3>
                      </div>

                      <div className="space-y-1 text-sm text-gray-600">
                        <p>📍 {outbreak.location}</p>
                        <p>📅 {formatDate(outbreak.dateReported)}</p>
                        <p>👤 {outbreak.reportedBy.name}</p>
                        <p>
                          {outbreak.affectedCount.animals
                            ? `🐷 ${outbreak.affectedCount.animals} animals`
                            : `🌾 ${outbreak.affectedCount.area} acres`}
                        </p>
                        <p className="flex items-center gap-1">
                          Status:
                          <Badge
                            style={{ backgroundColor: getStatusColor(outbreak.status) }}
                            className="text-white text-xs"
                          >
                            {outbreak.status.toUpperCase()}
                          </Badge>
                        </p>
                        <p className="text-xs text-gray-500">
                          Distance: {calculateDistance(userLocation, outbreak.coordinates)} km
                        </p>
                      </div>

                      <div className="mt-3 pt-2 border-t border-gray-200">
                        <p className="text-xs text-gray-600 line-clamp-2">
                          {outbreak.symptoms}
                        </p>
                      </div>

                      <div className="flex gap-2 mt-3">
                        <Button
                          size="sm"
                          variant="outline"
                          className="flex-1 text-xs"
                          onClick={() => handleViewDetails(outbreak)}
                        >
                          <Info className="h-3 w-3 mr-1" />
                          {t('outbreakMap.details')}
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="flex-1 text-xs"
                          onClick={() => handleGetDirections(outbreak)}
                        >
                          <Navigation className="h-3 w-3 mr-1" />
                          {t('outbreakMap.directions')}
                        </Button>
                      </div>
                    </div>
                  </Popup>
                </Marker>
              ))}

              <MapController selectedOutbreak={selectedOutbreak} />
            </MapContainer>
          </div>
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
          <div className="bg-white rounded-lg shadow p-4 text-center">
            <p className="text-2xl font-bold text-gray-900">{filteredOutbreaks.length}</p>
            <p className="text-sm text-gray-600">{t('outbreakMap.shownOnMap')}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-4 text-center">
            <p className="text-2xl font-bold text-red-600">{activeCount}</p>
            <p className="text-sm text-gray-600">{t('outbreakMap.activeCases')}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-4 text-center">
            <p className="text-2xl font-bold text-yellow-600">{recentCount}</p>
            <p className="text-sm text-gray-600">{t('outbreakMap.recentCases')}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-4 text-center">
            <p className="text-2xl font-bold text-green-600">{resolvedCount}</p>
            <p className="text-sm text-gray-600">{t('outbreakMap.resolved')}</p>
          </div>
        </div>
      </div>

      {/* Details Modal */}
      <Dialog open={showDetailsModal} onOpenChange={setShowDetailsModal}>
        <DialogContent className="sm:max-w-lg">
          {selectedOutbreak && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <span className="text-2xl">
                    {selectedOutbreak.diseaseType === 'livestock' ? '🐷' : '🌾'}
                  </span>
                  {selectedOutbreak.disease}
                </DialogTitle>
              </DialogHeader>

              <div className="space-y-4 mt-4">
                <div className="flex items-center gap-2">
                  <Badge
                    style={{ backgroundColor: getStatusColor(selectedOutbreak.status) }}
                    className="text-white"
                  >
                    {selectedOutbreak.status.toUpperCase()}
                  </Badge>
                  <span className="text-sm text-gray-500">Case ID: {selectedOutbreak.caseId}</span>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-500">{t('outbreakMap.location')}</p>
                    <p className="font-medium">{selectedOutbreak.location}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">{t('outbreakMap.dateReported')}</p>
                    <p className="font-medium">{formatDate(selectedOutbreak.dateReported)}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">{t('outbreakMap.reportedBy')}</p>
                    <p className="font-medium">{selectedOutbreak.reportedBy.name}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">{t('outbreakMap.contact')}</p>
                    <p className="font-medium">{selectedOutbreak.reportedBy.contact}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">{t('outbreakMap.affected')}</p>
                    <p className="font-medium">
                      {selectedOutbreak.affectedCount.animals
                        ? `${selectedOutbreak.affectedCount.animals} animals`
                        : `${selectedOutbreak.affectedCount.area} acres`}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500">{t('outbreakMap.distanceFromYou')}</p>
                    <p className="font-medium">
                      {calculateDistance(userLocation, selectedOutbreak.coordinates)} km
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-gray-500 text-sm mb-1">{t('outbreakMap.description')}</p>
                  <p className="text-sm bg-gray-50 p-3 rounded-lg">{selectedOutbreak.symptoms}</p>
                </div>

                {selectedOutbreak.verifiedBy && (
                  <div>
                    <p className="text-gray-500 text-sm mb-1">{t('outbreakMap.verifiedBy')}</p>
                    <p className="text-sm font-medium text-green-700">
                      ✓ {selectedOutbreak.verifiedBy}
                    </p>
                  </div>
                )}

                <div className="flex gap-3 pt-2">
                  <Button
                    className="flex-1 bg-[#1F4788] hover:bg-[#1a3a70]"
                    onClick={() => handleGetDirections(selectedOutbreak)}
                  >
                    <Navigation className="h-4 w-4 mr-2" />
                    {t('outbreakMap.getDirections')}
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
