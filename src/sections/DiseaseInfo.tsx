import { useState } from 'react';
import { Info, Shield, AlertTriangle, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { diseaseInfo } from '@/data/outbreaks';
import type { DiseaseInfo as DiseaseInfoType } from '@/types';

export function DiseaseInfo() {
  const [selectedDisease, setSelectedDisease] = useState<DiseaseInfoType | null>(null);

  return (
    <section id="diseases" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            🦠 Common Diseases & Prevention
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Learn about common livestock diseases and crop pests affecting Kerala farmers. 
            Early detection and proper prevention can save your livelihood.
          </p>
        </div>

        {/* Disease Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {diseaseInfo.map((disease) => (
            <Card 
              key={disease.id}
              className="hover:shadow-xl transition-all duration-300 cursor-pointer group"
              onClick={() => setSelectedDisease(disease)}
            >
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <span className="text-4xl">{disease.icon}</span>
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                    disease.type === 'livestock' 
                      ? 'bg-orange-100 text-orange-700' 
                      : 'bg-green-100 text-green-700'
                  }`}>
                    {disease.type === 'livestock' ? 'Livestock' : 'Crop Pest'}
                  </span>
                </div>
                <CardTitle className="text-xl mt-3 group-hover:text-teal-700 transition-colors">
                  {disease.name}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm line-clamp-3 mb-4">
                  {disease.description}
                </p>
                
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-700">Key Symptoms:</p>
                  <ul className="space-y-1">
                    {disease.symptoms.slice(0, 3).map((symptom, index) => (
                      <li key={index} className="text-sm text-gray-600 flex items-start gap-2">
                        <span className="text-red-500 mt-1">•</span>
                        <span className="line-clamp-1">{symptom}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Button 
                  variant="outline" 
                  className="w-full mt-4 group-hover:bg-teal-700 group-hover:text-white transition-colors"
                >
                  <Info className="h-4 w-4 mr-2" />
                  Learn More
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Tips Section */}
        <div className="mt-12 bg-gradient-to-r from-green-50 to-teal-50 rounded-2xl p-6 md:p-8">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="flex-1">
              <h3 className="text-xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                <Shield className="h-6 w-6 text-green-600" />
                General Prevention Tips
              </h3>
              <div className="grid sm:grid-cols-2 gap-3 mt-4">
                <div className="flex items-start gap-2">
                  <span className="w-6 h-6 rounded-full bg-green-500 text-white flex items-center justify-center text-xs flex-shrink-0">1</span>
                  <p className="text-sm text-gray-700">Maintain strict biosecurity at farm entrances</p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="w-6 h-6 rounded-full bg-green-500 text-white flex items-center justify-center text-xs flex-shrink-0">2</span>
                  <p className="text-sm text-gray-700">Vaccinate livestock regularly</p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="w-6 h-6 rounded-full bg-green-500 text-white flex items-center justify-center text-xs flex-shrink-0">3</span>
                  <p className="text-sm text-gray-700">Monitor crops and animals daily</p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="w-6 h-6 rounded-full bg-green-500 text-white flex items-center justify-center text-xs flex-shrink-0">4</span>
                  <p className="text-sm text-gray-700">Report unusual symptoms immediately</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm">
              <p className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                <Phone className="h-4 w-4 text-teal-600" />
                Emergency Helpline
              </p>
              <p className="text-2xl font-bold text-teal-700">1800-425-1801</p>
              <p className="text-xs text-gray-500 mt-1">Animal Husbandry Department</p>
            </div>
          </div>
        </div>
      </div>

      {/* Disease Detail Modal */}
      <Dialog open={!!selectedDisease} onOpenChange={() => setSelectedDisease(null)}>
        <DialogContent className="sm:max-w-2xl max-h-[85vh] overflow-y-auto">
          {selectedDisease && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-3 text-2xl">
                  <span className="text-3xl">{selectedDisease.icon}</span>
                  {selectedDisease.name}
                </DialogTitle>
              </DialogHeader>
              
              <div className="space-y-6 mt-4">
                {/* Description */}
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                    <Info className="h-4 w-4 text-teal-600" />
                    What is it?
                  </h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {selectedDisease.description}
                  </p>
                </div>

                {/* Symptoms */}
                <div className="bg-red-50 rounded-lg p-4">
                  <h4 className="font-semibold text-red-800 mb-3 flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4" />
                    Symptoms to Watch For
                  </h4>
                  <ul className="space-y-2">
                    {selectedDisease.symptoms.map((symptom, index) => (
                      <li 
                        key={index} 
                        className="text-sm text-red-700 flex items-start gap-2"
                      >
                        <span className="font-bold">{index + 1}.</span>
                        {symptom}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Prevention */}
                <div className="bg-green-50 rounded-lg p-4">
                  <h4 className="font-semibold text-green-800 mb-3 flex items-center gap-2">
                    <Shield className="h-4 w-4" />
                    Prevention Measures
                  </h4>
                  <ul className="space-y-2">
                    {selectedDisease.prevention.map((measure, index) => (
                      <li 
                        key={index} 
                        className="text-sm text-green-700 flex items-start gap-2"
                      >
                        <span className="text-green-500">✓</span>
                        {measure}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Emergency Contact */}
                <div className="bg-teal-50 rounded-lg p-4">
                  <h4 className="font-semibold text-teal-800 mb-2 flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    Emergency Contact
                  </h4>
                  <p className="text-sm text-teal-700">
                    If you suspect {selectedDisease.name} in your farm, contact:
                  </p>
                  <p className="text-lg font-bold text-teal-900 mt-2">
                    {selectedDisease.emergencyContact}
                  </p>
                </div>

                {/* What to do */}
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <h4 className="font-semibold text-yellow-800 mb-2">
                    ⚠️ What to do if suspected:
                  </h4>
                  <ol className="space-y-2 text-sm text-yellow-700">
                    <li className="flex items-start gap-2">
                      <span className="font-bold">1.</span>
                      Isolate affected animals/crops immediately
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold">2.</span>
                      Do not move animals or harvested crops from the area
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold">3.</span>
                      Call the emergency helpline immediately
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold">4.</span>
                      Report on AgriAlert to alert nearby farmers
                    </li>
                  </ol>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
