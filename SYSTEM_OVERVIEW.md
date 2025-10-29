# SkyBook India - AI-Powered Flight Booking System

## Overview
A full-stack flight booking system for India with real-time search, AI assistance, and secure payment integration.

## Key Features

### 1. Flight Search & Booking
- Real-time flight search across major Indian cities (12 airports)
- Price comparison and filtering
- Multiple travel classes (Economy, Premium Economy, Business, First)
- One-way and round-trip options
- Automatic seat assignment based on preferences

### 2. Smart AI Travel Assistant
- Multi-language support: English, Hindi, Tamil, Bengali
- Intelligent suggestions for:
  - Cheaper alternative dates (save up to ₹2000)
  - Alternative routes via connecting cities
  - Eco-friendly flight options
- Context-aware responses based on search history
- Persistent chat history

### 3. User Authentication & Dashboard
- Secure email/password authentication via Supabase
- Personal dashboard with booking history
- Real-time booking status tracking
- Downloadable e-tickets (TXT format)
- Profile management

### 4. Payment Integration
- Multiple payment methods:
  - Credit/Debit Cards
  - UPI
  - Net Banking
  - Digital Wallets
- Currently in demo mode (ready for Stripe integration)
- Secure transaction tracking

### 5. Responsive Design
- Modern MakeMyTrip-inspired UI
- Mobile-first responsive design
- Smooth animations and transitions
- Accessible interface

## Technical Stack

### Frontend
- React 18 with TypeScript
- Tailwind CSS for styling
- Lucide React for icons
- Vite for build tooling

### Backend & Database
- Supabase (PostgreSQL)
- Row Level Security (RLS) enabled
- Real-time data synchronization

### Tables
1. **profiles** - Extended user information
2. **flights** - Cached flight data (30-min TTL)
3. **bookings** - User bookings with passenger details
4. **payment_transactions** - Payment history
5. **ai_chat_history** - AI assistant conversations
6. **search_history** - User search patterns

## Supported Airports
- DEL (Delhi)
- BOM (Mumbai)
- BLR (Bangalore)
- MAA (Chennai)
- CCU (Kolkata)
- HYD (Hyderabad)
- GOI (Goa)
- AMD (Ahmedabad)
- COK (Kochi)
- PNQ (Pune)
- JAI (Jaipur)
- IXC (Chandigarh)

## Airlines Included
- IndiGo (6E)
- Air India (AI)
- SpiceJet (SG)
- Vistara (UK)
- Go First (G8)
- AirAsia India (I5)

## Usage Flow

1. **Search**: Enter origin, destination, dates, and passenger count
2. **Compare**: View results sorted by price with eco-friendly indicators
3. **Sign In**: Create account or sign in to book
4. **Book**: Fill passenger details and contact information
5. **Pay**: Select payment method and complete transaction
6. **Confirm**: Receive booking reference and e-ticket
7. **Manage**: Access dashboard to view and download tickets

## AI Assistant Capabilities

### Supported Queries
- "Show me cheaper dates" - Alternative date suggestions
- "Eco-friendly options" - Low emission flights
- "Help with booking" - Step-by-step guidance
- "Cheaper routes" - Connecting flight alternatives

### Languages
- English (EN)
- हिंदी (HI)
- தமிழ் (TA)
- বাংলা (BN)

## Future Enhancements

### Ready for Integration
- Amadeus API for real flight data
- Skyscanner API for price comparison
- FlightAware for live tracking
- Stripe for payment processing

### Potential Features
- Flight status notifications
- Price alerts
- Loyalty programs
- Group bookings
- Travel insurance
- Hotel & car rental integration

## Security Features
- Row Level Security (RLS) on all tables
- Secure authentication via Supabase
- Password hashing
- Protected API endpoints
- HTTPS-only in production
- No exposed secrets or keys

## Performance
- Flight data caching (30-min TTL)
- Optimized database indexes
- Lazy loading of components
- Code splitting with Vite
- Gzip compression

## Development Notes
- Mock flight data simulates real-time API
- Payment in demo mode (ready for production)
- All data stored in Supabase PostgreSQL
- Fully type-safe with TypeScript
- Build time: ~4 seconds
- Bundle size: ~330KB (gzipped: ~95KB)
