import { MapPin, FileText, Activity, Sprout, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { trendData } from '@/data/outbreaks';
import { useTranslation } from '@/hooks/useTranslation';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler
);

interface HomePageProps {
  activeCases: number;
  totalReports: number;
  panchayatsAffected: number;
}

export function HomePage({ activeCases, totalReports, panchayatsAffected }: HomePageProps) {
  const { t } = useTranslation();

  const trendChartData = {
    labels: trendData.map(d => d.date),
    datasets: [
      {
        label: t('homePage.outbreakTrend'),
        data: trendData.map(d => d.cases),
        borderColor: '#0d9488',
        backgroundColor: 'rgba(13, 148, 136, 0.1)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#0d9488',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6,
      },
    ],
  };

  const trendChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        padding: 12,
        cornerRadius: 8,
      },
    },
    scales: {
      x: { grid: { display: false } },
      y: { beginAtZero: true, grid: { color: 'rgba(0, 0, 0, 0.05)' } },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 via-green-100/50 to-white pt-16">
      {/* Hero Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
              {t('hero.subheading')}
            </h2>

            {/* Tagline */}
            <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
              {t('hero.tagline')}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <Button
                asChild
                className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-6 text-lg rounded-lg shadow-lg hover:shadow-xl transition-all"
              >
                <Link to="/map">
                  <MapPin className="h-5 w-5 mr-2" />
                  {t('hero.viewOutbreaks')}
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-2 border-green-500 text-green-600 hover:bg-green-50 px-8 py-6 text-lg rounded-lg"
              >
                <Link to="/report">
                  <FileText className="h-5 w-5 mr-2" />
                  {t('hero.reportCase')}
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Link>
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
                  <p className="text-sm sm:text-base text-gray-600">{t('hero.activeOutbreaks')}</p>
                </div>
                <div className="text-center border-x border-gray-200">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <FileText className="h-5 w-5 text-teal-500" />
                    <span className="text-3xl sm:text-4xl font-bold text-gray-900">{totalReports}</span>
                  </div>
                  <p className="text-sm sm:text-base text-gray-600">{t('hero.totalReports')}</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <MapPin className="h-5 w-5 text-green-500" />
                    <span className="text-3xl sm:text-4xl font-bold text-gray-900">{panchayatsAffected}</span>
                  </div>
                  <p className="text-sm sm:text-base text-gray-600">{t('hero.panchayatsAffected')}</p>
                </div>
              </div>
            </div>

            {/* Trust Indicators */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-gray-500">
              <span className="flex items-center gap-1">
                <span className="text-green-500">✓</span> {t('hero.realTimeAlerts')}
              </span>
              <span className="flex items-center gap-1">
                <span className="text-green-500">✓</span> {t('hero.communityReporting')}
              </span>
              <span className="flex items-center gap-1">
                <span className="text-green-500">✓</span> {t('hero.expertVerified')}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats Preview */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">{t('homePage.outbreakTrend')}</h2>
            <p className="text-gray-600">{t('homePage.trackDiseasePatterns')}</p>
          </div>

          <Card className="max-w-3xl mx-auto">
            <CardContent className="p-6">
              <div className="h-[250px]">
                <Line data={trendChartData} options={trendChartOptions} />
              </div>
            </CardContent>
          </Card>

          <div className="text-center mt-8">
            <Button asChild variant="outline" className="border-teal-600 text-teal-700 hover:bg-teal-50">
              <Link to="/map">
                {t('homePage.viewFullMap')}
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">{t('homePage.quickActions')}</h2>
            <p className="text-gray-600">{t('homePage.accessKeyFeatures')}</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <Link to="/map" className="group">
              <Card className="h-full hover:shadow-lg transition-all group-hover:border-teal-300">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <MapPin className="h-6 w-6 text-teal-600" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{t('homePage.viewMap')}</h3>
                  <p className="text-gray-600 text-sm">{t('homePage.seeActiveOutbreaks')}</p>
                </CardContent>
              </Card>
            </Link>

            <Link to="/report" className="group">
              <Card className="h-full hover:shadow-lg transition-all group-hover:border-teal-300">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <FileText className="h-6 w-6 text-green-600" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{t('homePage.reportTitle')}</h3>
                  <p className="text-gray-600 text-sm">{t('homePage.submitNewOutbreak')}</p>
                </CardContent>
              </Card>
            </Link>

            <Link to="/diseases" className="group">
              <Card className="h-full hover:shadow-lg transition-all group-hover:border-teal-300">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Activity className="h-6 w-6 text-orange-600" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{t('homePage.learnTitle')}</h3>
                  <p className="text-gray-600 text-sm">{t('homePage.diseaseInformation')}</p>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
