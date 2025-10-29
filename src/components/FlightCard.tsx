import React from 'react';
import { Plane, Clock, Leaf, ArrowRight } from 'lucide-react';
import type { Flight } from '../services/flightService';
import { getAirportName } from '../services/flightService';

interface FlightCardProps {
  flight: Flight;
  onSelect: (flight: Flight) => void;
}

export const FlightCard: React.FC<FlightCardProps> = ({ flight, onSelect }) => {
  const departureTime = new Date(flight.departure_time);
  const arrivalTime = new Date(flight.arrival_time);
  const hours = Math.floor(flight.duration_minutes / 60);
  const minutes = flight.duration_minutes % 60;

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  };

  const isLowEmissions = flight.carbon_emissions && flight.carbon_emissions < 50;

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6 border border-gray-100 hover:border-blue-300">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="flex-shrink-0">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex items-center justify-center">
              <Plane className="w-8 h-8 text-blue-600" />
            </div>
          </div>
          <div>
            <h3 className="font-bold text-lg text-gray-900">{flight.airline}</h3>
            <p className="text-sm text-gray-500">{flight.flight_number}</p>
            <p className="text-xs text-gray-400 mt-1">{flight.aircraft_type}</p>
          </div>
        </div>

        <div className="flex-1 flex items-center justify-between gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-900">{formatTime(departureTime)}</p>
            <p className="text-sm text-gray-600 font-medium">{flight.origin}</p>
            <p className="text-xs text-gray-500">{getAirportName(flight.origin)}</p>
          </div>

          <div className="flex-1 flex flex-col items-center px-4">
            <div className="flex items-center gap-2 text-gray-500 mb-2">
              <Clock className="w-4 h-4" />
              <span className="text-sm font-medium">
                {hours}h {minutes}m
              </span>
            </div>
            <div className="w-full h-px bg-gray-300 relative">
              <ArrowRight className="w-5 h-5 text-blue-600 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white" />
            </div>
            <p className="text-xs text-green-600 font-medium mt-2">
              {flight.is_direct ? 'Direct' : 'Connecting'}
            </p>
          </div>

          <div className="text-center">
            <p className="text-2xl font-bold text-gray-900">{formatTime(arrivalTime)}</p>
            <p className="text-sm text-gray-600 font-medium">{flight.destination}</p>
            <p className="text-xs text-gray-500">{getAirportName(flight.destination)}</p>
          </div>
        </div>

        <div className="flex flex-col items-end gap-3 lg:min-w-[180px]">
          <div className="text-right">
            <p className="text-3xl font-bold text-gray-900">
              ₹{flight.price.toLocaleString('en-IN')}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              {flight.available_seats} seats left
            </p>
          </div>

          {isLowEmissions && (
            <div className="flex items-center gap-1 text-green-600 text-xs bg-green-50 px-2 py-1 rounded-full">
              <Leaf className="w-3 h-3" />
              <span className="font-medium">Eco-Friendly</span>
            </div>
          )}

          <button
            onClick={() => onSelect(flight)}
            className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-all shadow-md hover:shadow-lg"
          >
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
};
