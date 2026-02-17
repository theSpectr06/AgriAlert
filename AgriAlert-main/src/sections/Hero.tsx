import { MapPin, FileText, Activity, Sprout } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { scrollToSection } from '@/lib/utils';

interface HeroProps {
  activeCases: number;
  totalReports: number;
  panchayatsAffected: number;
}

export function Hero({ activeCases, totalReports, panchayatsAffected }: HeroProps) {
  return (
    <section 
      id="hero" 
      className="min-h-[600px] pt-16 bg-gradient-to-b from-green-50 via-green-100/50 to-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          {/* Main Heading */}
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sprout className="h-12 w-12 sm:h-16 sm:w-16 text-teal-600" />
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900">
              AgriAlert
            </h1>
          </div>
          
          {/* Subheading */}
          <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-teal-700 mb-4">
            Early Warning System for Kerala Farmers
          </h2>
          
          {/* Tagline */}
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
            Protecting Livelihoods Through Technology. Stay informed about disease outbreaks 
            and crop pests in your area with real-time alerts and community reporting.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Button 
              onClick={() => scrollToSection('map')}
              className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-6 text-lg rounded-lg shadow-lg hover:shadow-xl transition-all"
            >
              <MapPin className="h-5 w-5 mr-2" />
              View Active Outbreaks
              <span className="ml-1">↓</span>
            </Button>
            <Button 
              onClick={() => scrollToSection('report')}
              variant="outline"
              className="border-2 border-green-500 text-green-600 hover:bg-green-50 px-8 py-6 text-lg rounded-lg"
            >
              <FileText className="h-5 w-5 mr-2" />
              Report Case
              <span className="ml-1">→</span>
            </Button>
          </div>

          {/* Stats Bar */}
          <div className="bg-white rounded-2xl shadow-lg p-6 max-w-3xl mx-auto">
            <div className="grid grid-cols-3 gap-4 sm:gap-8">
              <div className="text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Activity className="h-5 w-5 text-red-500" />
                  <span className="text-3xl sm:text-4xl font-bold text-gray-900">{activeCases}</span>
                </div>
                <p className="text-sm sm:text-base text-gray-600">Active Outbreaks</p>
              </div>
              <div className="text-center border-x border-gray-200">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <FileText className="h-5 w-5 text-blue-500" />
                  <span className="text-3xl sm:text-4xl font-bold text-gray-900">{totalReports}</span>
                </div>
                <p className="text-sm sm:text-base text-gray-600">Total Reports</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <MapPin className="h-5 w-5 text-green-500" />
                  <span className="text-3xl sm:text-4xl font-bold text-gray-900">{panchayatsAffected}</span>
                </div>
                <p className="text-sm sm:text-base text-gray-600">Panchayats Affected</p>
              </div>
            </div>
          </div>

          {/* Trust Indicators */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-gray-500">
            <span className="flex items-center gap-1">
              <span className="text-green-500">✓</span> Real-time Alerts
            </span>
            <span className="flex items-center gap-1">
              <span className="text-green-500">✓</span> Community Reporting
            </span>
            <span className="flex items-center gap-1">
              <span className="text-green-500">✓</span> Expert Verified
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
