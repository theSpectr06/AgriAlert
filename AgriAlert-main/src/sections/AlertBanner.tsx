import { useState } from 'react';
import { AlertTriangle, X, MapPin, Calendar, Users, ArrowRight, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useTranslation } from '@/hooks/useTranslation';
import type { Outbreak } from '@/types';
import { calculateDistance, formatDate } from '@/lib/utils';

interface AlertBannerProps {
  outbreaks: Outbreak[];
  userLocation: { lat: number; lng: number; name: string };
  dismissedAlerts: number[];
  onDismiss: (outbreakId: number) => void;
  onViewDetails: (outbreak: Outbreak) => void;
}

export function AlertBanner({
  outbreaks,
  userLocation,
  dismissedAlerts,
  onDismiss,
  onViewDetails
}: AlertBannerProps) {
  const { t } = useTranslation();
  const [showGuidelines, setShowGuidelines] = useState(false);

  // Get active outbreaks within 10km that haven't been dismissed
  const nearbyOutbreaks = outbreaks.filter(
    o =>
      o.status === 'active' &&
      !dismissedAlerts.includes(o.id) &&
      calculateDistance(userLocation, o.coordinates) <= 10
  );

  if (nearbyOutbreaks.length === 0) return null;

  // Show the most recent nearby outbreak
  const alertOutbreak = nearbyOutbreaks[0];
  const distance = calculateDistance(userLocation, alertOutbreak.coordinates);

  return (
    <>
      <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white py-4 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3 flex-1">
              <AlertTriangle className="h-6 w-6 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-lg">
                  {t('alertBanner.alert')} {alertOutbreak.disease} {t('alertBanner.detected')}
                </h3>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1 text-sm text-white/90">
                  <span className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    {alertOutbreak.location} ({distance} {t('alertBanner.kmFromYou')})
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {formatDate(alertOutbreak.dateReported)}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    {alertOutbreak.affectedCount.animals
                      ? `${alertOutbreak.affectedCount.animals} ${t('alertBanner.animals')}`
                      : `${alertOutbreak.affectedCount.area} ${t('alertBanner.acres')}`}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <Button
                onClick={() => onViewDetails(alertOutbreak)}
                variant="secondary"
                size="sm"
                className="bg-white/20 hover:bg-white/30 text-white border-0"
              >
                {t('alertBanner.viewDetails')}
                <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
              <Button
                onClick={() => setShowGuidelines(true)}
                variant="secondary"
                size="sm"
                className="bg-white/20 hover:bg-white/30 text-white border-0"
              >
                <Shield className="h-4 w-4 mr-1" />
                {t('alertBanner.safetyGuidelines')}
              </Button>
              <Button
                onClick={() => onDismiss(alertOutbreak.id)}
                variant="ghost"
                size="icon"
                className="text-white hover:bg-white/20"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Safety Guidelines Modal */}
      <Dialog open={showGuidelines} onOpenChange={setShowGuidelines}>
        <DialogContent className="sm:max-w-lg max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-xl">
              <Shield className="h-6 w-6 text-green-600" />
              {t('alertBanner.safetyGuidelines')} - {alertOutbreak.disease}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4 mt-4">
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <h4 className="font-semibold text-red-800 mb-2">⚠️ Immediate Actions</h4>
              <ul className="space-y-2 text-sm text-red-700">
                <li className="flex items-start gap-2">
                  <span className="font-bold">1.</span>
                  Isolate any animals showing symptoms immediately
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold">2.</span>
                  Do not move animals to or from your farm
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold">3.</span>
                  Contact veterinary authorities: 1800-425-1801
                </li>
              </ul>
            </div>

            <div className="bg-teal-50 border border-teal-200 rounded-lg p-4">
              <h4 className="font-semibold text-teal-800 mb-2">🛡️ {t('diseaseInfo.generalPrevention')}</h4>
              <ul className="space-y-2 text-sm text-teal-700">
                <li>• {t('diseaseInfo.maintainBiosecurity')}</li>
                <li>• Disinfect vehicles and equipment entering your farm</li>
                <li>• Avoid visitors to your livestock area</li>
                <li>• Report any unusual symptoms immediately</li>
                <li>• Keep records of all animal movements</li>
              </ul>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <h4 className="font-semibold text-green-800 mb-2">📞 Emergency Contacts</h4>
              <div className="space-y-2 text-sm text-green-700">
                <p>Animal Husbandry Helpline: <strong>1800-425-1801</strong></p>
                <p>Kisan Call Center: <strong>1800-180-1551</strong></p>
                <p>District Veterinary Office: <strong>0487-233xxxx</strong></p>
              </div>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <h4 className="font-semibold text-yellow-800 mb-2">📋 {t('diseaseInfo.keySymptoms')}</h4>
              <p className="text-sm text-yellow-700">{alertOutbreak.symptoms}</p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
