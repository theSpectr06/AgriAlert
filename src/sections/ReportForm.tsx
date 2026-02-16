import { useState } from 'react';
import { FileText, MapPin, Upload, Check, AlertCircle, Phone, User, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Checkbox } from '@/components/ui/checkbox';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { diseaseOptions } from '@/data/outbreaks';
import type { ReportFormData } from '@/types';
import { isValidPhone, generateCaseId } from '@/lib/utils';

interface ReportFormProps {
  onSubmit: (data: ReportFormData) => void;
  isLoggedIn: boolean;
  currentUser: { name: string; phone: string } | null;
}

export function ReportForm({ onSubmit, isLoggedIn, currentUser }: ReportFormProps) {
  const [formData, setFormData] = useState<Partial<ReportFormData>>({
    name: currentUser?.name || '',
    contact: currentUser?.phone || '',
    affectedType: 'pigs',
    vetConsulted: 'no',
    photos: [],
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [caseId, setCaseId] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name?.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.contact?.trim()) {
      newErrors.contact = 'Contact number is required';
    } else if (!isValidPhone(formData.contact)) {
      newErrors.contact = 'Please enter a valid 10-digit phone number';
    }

    if (!formData.location?.trim()) {
      newErrors.location = 'Location is required';
    }

    if (!formData.diseaseType) {
      newErrors.diseaseType = 'Please select disease type';
    }

    if (!formData.affectedCount || formData.affectedCount <= 0) {
      newErrors.affectedCount = 'Please enter a valid number';
    }

    if (!formData.description?.trim() || formData.description.length < 20) {
      newErrors.description = 'Please provide at least 20 characters describing the symptoms';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    const completeData = formData as ReportFormData;
    const newCaseId = generateCaseId(completeData.diseaseType);
    setCaseId(newCaseId);
    
    onSubmit(completeData);
    
    setIsSubmitting(false);
    setShowSuccess(true);
    
    // Reset form
    setFormData({
      name: currentUser?.name || '',
      contact: currentUser?.phone || '',
      affectedType: 'pigs',
      vetConsulted: 'no',
      photos: [],
    });
    setUploadedFiles([]);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const fileNames = Array.from(files).slice(0, 3).map(f => f.name);
      setUploadedFiles(fileNames);
      setFormData(prev => ({ ...prev, photos: Array.from(files).slice(0, 3) }));
    }
  };

  const handleUseCurrentLocation = () => {
    // For prototype, simulate getting location
    setFormData(prev => ({ 
      ...prev, 
      location: 'Thrissur Town Center (Auto-detected)',
      coordinates: { lat: 10.5276, lng: 76.2144 }
    }));
  };

  return (
    <section id="report" className="py-16 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            📝 Report an Outbreak
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Help protect your community by reporting suspected disease outbreaks early. 
            Your report will be verified by veterinary officers within 24 hours.
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Personal Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">
                Personal Information
              </h3>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">
                    Your Name <span className="text-red-500">*</span>
                  </Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      id="name"
                      placeholder="Enter your full name"
                      value={formData.name || ''}
                      onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      className={`pl-10 ${errors.name ? 'border-red-500' : ''}`}
                    />
                  </div>
                  {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contact">
                    Contact Number <span className="text-red-500">*</span>
                  </Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      id="contact"
                      type="tel"
                      placeholder="10-digit mobile number"
                      value={formData.contact || ''}
                      onChange={(e) => setFormData(prev => ({ ...prev, contact: e.target.value }))}
                      className={`pl-10 ${errors.contact ? 'border-red-500' : ''}`}
                    />
                  </div>
                  {errors.contact && <p className="text-sm text-red-500">{errors.contact}</p>}
                </div>
              </div>
            </div>

            {/* Location */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">
                Location Details
              </h3>
              
              <div className="space-y-2">
                <Label htmlFor="location">
                  Location/Panchayat <span className="text-red-500">*</span>
                </Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    id="location"
                    placeholder="Enter your village/panchayat name"
                    value={formData.location || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                    className={`pl-10 ${errors.location ? 'border-red-500' : ''}`}
                  />
                </div>
                {errors.location && <p className="text-sm text-red-500">{errors.location}</p>}
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleUseCurrentLocation}
                  className="text-teal-600 border-teal-300 hover:bg-teal-50"
                >
                  <MapPin className="h-4 w-4 mr-1" />
                  Use Current Location
                </Button>
              </div>
            </div>

            {/* Disease Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">
                Disease/Pest Information
              </h3>
              
              <div className="space-y-2">
                <Label>
                  Disease/Pest Type <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.diseaseType}
                  onValueChange={(value) => setFormData(prev => ({ ...prev, diseaseType: value }))}
                >
                  <SelectTrigger className={errors.diseaseType ? 'border-red-500' : ''}>
                    <SelectValue placeholder="Select disease type" />
                  </SelectTrigger>
                  <SelectContent>
                    {diseaseOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.diseaseType && <p className="text-sm text-red-500">{errors.diseaseType}</p>}
              </div>

              <div className="space-y-2">
                <Label>Type of Livestock/Crop Affected</Label>
                <RadioGroup
                  value={formData.affectedType}
                  onValueChange={(value: any) => setFormData(prev => ({ ...prev, affectedType: value }))}
                  className="flex flex-wrap gap-4"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="pigs" id="pigs" />
                    <Label htmlFor="pigs" className="cursor-pointer">Pigs</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="cattle" id="cattle" />
                    <Label htmlFor="cattle" className="cursor-pointer">Cattle</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="poultry" id="poultry" />
                    <Label htmlFor="poultry" className="cursor-pointer">Poultry</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="crops" id="crops" />
                    <Label htmlFor="crops" className="cursor-pointer">Crops</Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="affectedCount">
                    Number Affected <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="affectedCount"
                    type="number"
                    min="1"
                    placeholder={formData.affectedType === 'crops' ? 'Area in acres' : 'Number of animals'}
                    value={formData.affectedCount || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, affectedCount: parseInt(e.target.value) || 0 }))}
                    className={errors.affectedCount ? 'border-red-500' : ''}
                  />
                  {errors.affectedCount && <p className="text-sm text-red-500">{errors.affectedCount}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="dateNoticed">When did you first notice symptoms?</Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      id="dateNoticed"
                      type="date"
                      value={formData.dateNoticed || ''}
                      onChange={(e) => setFormData(prev => ({ ...prev, dateNoticed: e.target.value }))}
                      className="pl-10"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Photos Upload */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">
                Photos (Optional)
              </h3>
              
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors">
                <Upload className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                <p className="text-sm text-gray-600 mb-2">
                  Upload photos of affected animals/crops
                </p>
                <p className="text-xs text-gray-500 mb-3">
                  Max 3 photos, 5MB each (JPG, PNG)
                </p>
                <Input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleFileChange}
                  className="hidden"
                  id="photo-upload"
                />
                <Label htmlFor="photo-upload" className="cursor-pointer">
                  <Button type="button" variant="outline" size="sm">
                    Choose Files
                  </Button>
                </Label>
                {uploadedFiles.length > 0 && (
                  <div className="mt-3 text-left">
                    <p className="text-sm font-medium text-gray-700 mb-1">Selected files:</p>
                    <ul className="text-sm text-gray-600">
                      {uploadedFiles.map((file, index) => (
                        <li key={index} className="flex items-center gap-1">
                          <Check className="h-3 w-3 text-green-500" />
                          {file}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="description">
                Description of Symptoms <span className="text-red-500">*</span>
              </Label>
              <Textarea
                id="description"
                placeholder="Describe the symptoms you observed in detail..."
                rows={4}
                value={formData.description || ''}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                className={errors.description ? 'border-red-500' : ''}
              />
              {errors.description && <p className="text-sm text-red-500">{errors.description}</p>}
              <p className="text-xs text-gray-500">
                Minimum 20 characters. Include details like symptoms, behavior changes, etc.
              </p>
            </div>

            {/* Vet Consultation */}
            <div className="space-y-2">
              <Label>Have you consulted a veterinarian?</Label>
              <RadioGroup
                value={formData.vetConsulted}
                onValueChange={(value: any) => setFormData(prev => ({ ...prev, vetConsulted: value }))}
                className="flex flex-wrap gap-4"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="yes" id="vet-yes" />
                  <Label htmlFor="vet-yes" className="cursor-pointer">Yes</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="no" id="vet-no" />
                  <Label htmlFor="vet-no" className="cursor-pointer">No</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="scheduled" id="vet-scheduled" />
                  <Label htmlFor="vet-scheduled" className="cursor-pointer">Scheduled</Label>
                </div>
              </RadioGroup>
            </div>

            {/* Confirmation */}
            <div className="flex items-start gap-2">
              <Checkbox id="confirm" required />
              <Label htmlFor="confirm" className="text-sm text-gray-600 cursor-pointer">
                I confirm that the information provided is accurate to the best of my knowledge.
              </Label>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-teal-600 hover:bg-teal-700 text-white py-6 text-lg"
            >
              {isSubmitting ? (
                <>
                  <span className="animate-spin mr-2">⏳</span>
                  Submitting...
                </>
              ) : (
                <>
                  <FileText className="h-5 w-5 mr-2" />
                  Submit Report →
                </>
              )}
            </Button>

            {!isLoggedIn && (
              <Alert className="bg-teal-50 border-teal-200">
                <AlertCircle className="h-4 w-4 text-teal-600" />
                <AlertDescription className="text-teal-700 text-sm">
                  You can submit reports without logging in, but logging in helps us track your reports and contact you easily.
                </AlertDescription>
              </Alert>
            )}
          </form>
        </div>
      </div>

      {/* Success Modal */}
      <Dialog open={showSuccess} onOpenChange={setShowSuccess}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="h-8 w-8 text-green-600" />
              </div>
              <span className="text-xl">Report Submitted Successfully!</span>
            </DialogTitle>
          </DialogHeader>
          
          <div className="text-center space-y-4">
            <p className="text-gray-600">
              Thank you for reporting! Your information will help protect the farming community.
            </p>
            
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-sm text-gray-500 mb-1">Your Case ID</p>
              <p className="text-2xl font-bold text-teal-700">{caseId}</p>
            </div>
            
            <div className="text-sm text-gray-600 space-y-2">
              <p>A veterinary officer will verify your report within 24 hours.</p>
              <p className="font-medium text-orange-600">Status: Pending Verification</p>
            </div>

            <div className="flex gap-3 pt-2">
              <Button 
                onClick={() => setShowSuccess(false)}
                className="flex-1 bg-teal-600 hover:bg-teal-700"
              >
                Close
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
