import { useMemo } from 'react';
import { Activity, FileText, MapPin, TrendingUp, Calendar } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { Outbreak } from '@/types';
import { trendData } from '@/data/outbreaks';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface StatisticsProps {
  outbreaks: Outbreak[];
}

export function Statistics({ outbreaks }: StatisticsProps) {
  // Calculate statistics
  const stats = useMemo(() => {
    const activeCases = outbreaks.filter(o => o.status === 'active').length;
    const totalReports = outbreaks.length;
    const thisWeekCases = outbreaks.filter(o => {
      const reportDate = new Date(o.dateReported);
      const oneWeekAgo = new Date();
      oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
      return reportDate >= oneWeekAgo;
    }).length;
    const panchayatsAffected = new Set(outbreaks.map(o => o.location)).size;

    // Disease breakdown
    const diseaseCounts = outbreaks.reduce((acc, o) => {
      acc[o.disease] = (acc[o.disease] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    // Type breakdown
    const livestockCount = outbreaks.filter(o => o.diseaseType === 'livestock').length;
    const cropCount = outbreaks.filter(o => o.diseaseType === 'crop').length;

    return {
      activeCases,
      totalReports,
      thisWeekCases,
      panchayatsAffected,
      diseaseCounts,
      livestockCount,
      cropCount
    };
  }, [outbreaks]);

  // Chart data for trend
  const trendChartData = {
    labels: trendData.map(d => d.date),
    datasets: [
      {
        label: 'New Cases',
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
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        padding: 12,
        cornerRadius: 8,
        titleFont: {
          size: 13,
        },
        bodyFont: {
          size: 13,
        },
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          font: {
            size: 11,
          },
        },
      },
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0, 0, 0, 0.05)',
        },
        ticks: {
          font: {
            size: 11,
          },
          stepSize: 1,
        },
      },
    },
  };

  // Disease breakdown chart
  const diseaseChartData = {
    labels: Object.keys(stats.diseaseCounts).slice(0, 5),
    datasets: [
      {
        label: 'Cases',
        data: Object.values(stats.diseaseCounts).slice(0, 5),
        backgroundColor: [
          '#EF4444',
          '#F59E0B',
          '#10B981',
          '#3B82F6',
          '#8B5CF6',
        ],
        borderRadius: 6,
        borderSkipped: false,
      },
    ],
  };

  const diseaseChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        padding: 12,
        cornerRadius: 8,
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          font: {
            size: 10,
          },
          maxRotation: 45,
        },
      },
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0, 0, 0, 0.05)',
        },
        ticks: {
          font: {
            size: 11,
          },
          stepSize: 1,
        },
      },
    },
  };

  const statCards = [
    {
      title: 'Active Cases',
      value: stats.activeCases,
      icon: Activity,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
    },
    {
      title: 'Total Reports',
      value: stats.totalReports,
      icon: FileText,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      title: 'This Week',
      value: stats.thisWeekCases,
      icon: Calendar,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
    },
    {
      title: 'Panchayats',
      value: stats.panchayatsAffected,
      icon: MapPin,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
  ];

  return (
    <section id="statistics" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            📊 Outbreak Statistics
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Real-time data and trends to help you understand the current situation 
            across Thrissur district.
          </p>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {statCards.map((card, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">{card.title}</p>
                    <p className="text-3xl font-bold text-gray-900">{card.value}</p>
                  </div>
                  <div className={`${card.bgColor} p-3 rounded-lg`}>
                    <card.icon className={`h-6 w-6 ${card.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Trend Chart */}
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <TrendingUp className="h-5 w-5 text-[#1F4788]" />
                Outbreak Trend (Last 30 Days)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[250px]">
                <Line data={trendChartData} options={trendChartOptions} />
              </div>
            </CardContent>
          </Card>

          {/* Disease Breakdown */}
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Activity className="h-5 w-5 text-[#1F4788]" />
                Cases by Disease
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[250px]">
                <Bar data={diseaseChartData} options={diseaseChartOptions} />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Additional Stats */}
        <div className="grid md:grid-cols-2 gap-6 mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Outbreak Type Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-8">
                <div className="flex-1">
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-gray-600">Livestock Diseases</span>
                    <span className="text-sm font-medium">{stats.livestockCount}</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-red-500 rounded-full"
                      style={{ 
                        width: `${(stats.livestockCount / stats.totalReports) * 100}%` 
                      }}
                    />
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-gray-600">Crop Pests</span>
                    <span className="text-sm font-medium">{stats.cropCount}</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-green-500 rounded-full"
                      style={{ 
                        width: `${(stats.cropCount / stats.totalReports) * 100}%` 
                      }}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Top Affected Areas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {Object.entries(
                  outbreaks.reduce((acc, o) => {
                    acc[o.location] = (acc[o.location] || 0) + 1;
                    return acc;
                  }, {} as Record<string, number>)
                )
                  .sort((a, b) => b[1] - a[1])
                  .slice(0, 4)
                  .map(([location, count], index) => (
                    <div key={location} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-xs font-medium text-gray-600">
                          {index + 1}
                        </span>
                        <span className="text-sm">{location}</span>
                      </div>
                      <span className="text-sm font-medium text-gray-900">{count} cases</span>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
