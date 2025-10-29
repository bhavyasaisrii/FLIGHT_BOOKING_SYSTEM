import React, { useState, useEffect } from 'react';
import { Plane, User as UserIcon, LayoutDashboard, CheckCircle } from 'lucide-react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { FlightSearch } from './components/FlightSearch';
import { FlightCard } from './components/FlightCard';
import { BookingModal } from './components/BookingModal';
import { AIAssistant } from './components/AIAssistant';
import { Dashboard } from './components/Dashboard';
import { AuthModal } from './components/AuthModal';
import { searchFlights, getAlternativeDates, getAlternativeRoutes } from './services/flightService';
import type { Flight, FlightSearchParams } from './services/flightService';

const AppContent: React.FC = () => {
  const { user, loading: authLoading } = useAuth();
  const [view, setView] = useState<'search' | 'dashboard'>('search');
  const [flights, setFlights] = useState<Flight[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedFlight, setSelectedFlight] = useState<Flight | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [searchParams, setSearchParams] = useState<FlightSearchParams | null>(null);
  const [bookingSuccess, setBookingSuccess] = useState<string | null>(null);

  const handleSearch = async (params: FlightSearchParams) => {
    setLoading(true);
    setSearchParams(params);
    try {
      const results = await searchFlights(params);
      setFlights(results);
    } catch (error) {
      console.error('Search failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFlightSelect = (flight: Flight) => {
    if (!user) {
      setShowAuthModal(true);
      return;
    }
    setSelectedFlight(flight);
  };

  const handleBookingSuccess = (reference: string) => {
    setSelectedFlight(null);
    setBookingSuccess(reference);
    setTimeout(() => {
      setBookingSuccess(null);
      setView('dashboard');
    }, 3000);
  };

  const aiContext = searchParams ? {
    flights,
    alternativeDates: getAlternativeDates(searchParams.departureDate),
    alternativeRoutes: getAlternativeRoutes(searchParams.origin, searchParams.destination),
  } : undefined;

  if (authLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Plane className="w-16 h-16 text-blue-600 animate-bounce mx-auto mb-4" />
          <p className="text-gray-600 text-lg">Loading...</p>
        </div>
      </div>
    );
  }

  if (view === 'dashboard' && user) {
    return (
      <>
        <Dashboard />
        <button
          onClick={() => setView('search')}
          className="fixed top-6 right-6 bg-white text-blue-600 px-4 py-2 rounded-lg shadow-lg hover:shadow-xl transition-all font-medium border border-blue-200 z-40"
        >
          Search Flights
        </button>
        <AIAssistant context={aiContext} />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="flex justify-between items-center mb-12">
            <div className="flex items-center gap-3">
              <div className="bg-white bg-opacity-20 p-3 rounded-xl backdrop-blur-sm">
                <Plane className="w-8 h-8" />
              </div>
              <div>
                <h1 className="text-4xl font-bold">SkyBook India</h1>
                <p className="text-blue-100 mt-1">Smart AI-Powered Flight Booking</p>
              </div>
            </div>

            <div className="flex gap-3">
              {user ? (
                <button
                  onClick={() => setView('dashboard')}
                  className="flex items-center gap-2 bg-white text-blue-600 px-4 py-2 rounded-lg font-medium hover:bg-blue-50 transition-colors"
                >
                  <LayoutDashboard className="w-5 h-5" />
                  My Bookings
                </button>
              ) : (
                <button
                  onClick={() => setShowAuthModal(true)}
                  className="flex items-center gap-2 bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors shadow-lg"
                >
                  <UserIcon className="w-5 h-5" />
                  Sign In
                </button>
              )}
            </div>
          </div>

          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4">
              Find Your Perfect Flight
            </h2>
            <p className="text-xl text-blue-100">
              Search, compare, and book flights across India with AI-powered suggestions
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4">
        <FlightSearch onSearch={handleSearch} loading={loading} />

        {bookingSuccess && (
          <div className="mt-8 bg-green-50 border-2 border-green-500 rounded-xl p-6 flex items-center gap-4 shadow-lg">
            <CheckCircle className="w-12 h-12 text-green-600 flex-shrink-0" />
            <div>
              <h3 className="text-xl font-bold text-green-900">Booking Confirmed!</h3>
              <p className="text-green-700 mt-1">
                Your booking reference is <span className="font-bold">{bookingSuccess}</span>
              </p>
              <p className="text-green-600 text-sm mt-1">
                Redirecting to your dashboard...
              </p>
            </div>
          </div>
        )}

        {loading ? (
          <div className="mt-12 text-center py-20">
            <Plane className="w-16 h-16 text-blue-600 animate-bounce mx-auto mb-4" />
            <p className="text-gray-600 text-lg font-medium">Searching for the best flights...</p>
            <p className="text-gray-500 mt-2">This will only take a moment</p>
          </div>
        ) : flights.length > 0 ? (
          <div className="mt-12 pb-12">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-gray-900">
                Available Flights ({flights.length})
              </h3>
              <div className="text-sm text-gray-600">
                Prices shown are for {searchParams?.passengers} passenger(s)
              </div>
            </div>
            <div className="space-y-4">
              {flights.map((flight) => (
                <FlightCard
                  key={flight.id}
                  flight={flight}
                  onSelect={handleFlightSelect}
                />
              ))}
            </div>
          </div>
        ) : searchParams ? (
          <div className="mt-12 text-center py-20">
            <p className="text-gray-600 text-lg">No flights found for your search criteria</p>
            <p className="text-gray-500 mt-2">Try adjusting your search parameters</p>
          </div>
        ) : null}
      </div>

      {selectedFlight && (
        <BookingModal
          flight={selectedFlight}
          onClose={() => setSelectedFlight(null)}
          onSuccess={handleBookingSuccess}
        />
      )}

      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />

      <AIAssistant context={aiContext} />

      <footer className="bg-gray-900 text-white py-12 mt-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Plane className="w-6 h-6" />
                <h3 className="text-xl font-bold">SkyBook India</h3>
              </div>
              <p className="text-gray-400">
                Your trusted partner for smart flight bookings across India
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Features</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Real-time Flight Search</li>
                <li>AI Travel Assistant</li>
                <li>Multi-language Support</li>
                <li>Eco-friendly Options</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li>24/7 Customer Service</li>
                <li>Secure Payments</li>
                <li>Instant E-Tickets</li>
                <li>Easy Cancellations</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 SkyBook India. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
