import { ReportForm } from '@/sections/ReportForm';
import type { ReportFormData, User } from '@/types';

interface ReportPageProps {
  onSubmit: (data: ReportFormData) => void;
  isLoggedIn: boolean;
  currentUser: User | null;
}

export function ReportPage({ onSubmit, isLoggedIn, currentUser }: ReportPageProps) {
  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <ReportForm 
        onSubmit={onSubmit}
        isLoggedIn={isLoggedIn}
        currentUser={currentUser ? { name: currentUser.name, phone: currentUser.phone } : null}
      />
    </div>
  );
}
