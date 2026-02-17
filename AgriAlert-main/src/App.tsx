import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useAppState } from '@/hooks/useAppState';
import { Navbar } from '@/sections/Navbar';
import { Footer } from '@/sections/Footer';
import { HomePage } from '@/pages/HomePage';
import { MapPage } from '@/pages/MapPage';
import { ReportPage } from '@/pages/ReportPage';
import { DiseasesPage } from '@/pages/DiseasesPage';
import './App.css';

function App() {
  const {
    outbreaks,
    userLocation,
    currentUser,
    isLoggedIn,
    selectedDiseaseFilter,
    dismissedAlerts,
    login,
    logout,
    addOutbreak,
    setDiseaseFilter,
    dismissAlert,
  } = useAppState();

  // Calculate stats for hero
  const activeCases = outbreaks.filter(o => o.status === 'active').length;
  const totalReports = outbreaks.length;
  const panchayatsAffected = new Set(outbreaks.map(o => o.location)).size;

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-white">
        {/* Navigation */}
        <Navbar 
          isLoggedIn={isLoggedIn} 
          currentUser={currentUser} 
          onLogin={login}
          onLogout={logout}
        />

        {/* Main Content */}
        <main>
          <Routes>
            <Route 
              path="/" 
              element={
                <HomePage 
                  activeCases={activeCases}
                  totalReports={totalReports}
                  panchayatsAffected={panchayatsAffected}
                />
              } 
            />
            <Route 
              path="/map" 
              element={
                <MapPage
                  outbreaks={outbreaks}
                  userLocation={userLocation}
                  selectedDiseaseFilter={selectedDiseaseFilter}
                  dismissedAlerts={dismissedAlerts}
                  onFilterChange={setDiseaseFilter}
                  onDismissAlert={dismissAlert}
                />
              } 
            />
            <Route 
              path="/report" 
              element={
                <ReportPage
                  onSubmit={addOutbreak}
                  isLoggedIn={isLoggedIn}
                  currentUser={currentUser}
                />
              } 
            />
            <Route path="/diseases" element={<DiseasesPage />} />
          </Routes>
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
