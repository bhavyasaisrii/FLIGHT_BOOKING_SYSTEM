# SkyBook Flight Booking - Java Spring Boot Conversion

## 🎯 Overview

This project has been successfully converted from **React/TypeScript** to **Java Spring Boot** with **Thymeleaf** templates. The entire frontend and backend logic has been reimplemented in Java.

## 📋 What Was Converted

### ✅ Models & Entities
- ✈️ **Flight.java** - Flight entity with JPA mapping
- 👤 **User.java** - User authentication entity
- 🎫 **Booking.java** - Booking management entity
- 👥 **Passenger.java** - Passenger details entity

### ✅ Services (Business Logic)
- 🔍 **FlightService.java** - Flight search and mock data generation
- 📝 **BookingService.java** - Booking creation and management
- 🤖 **AIAssistantService.java** - Multilingual AI assistant
- 🔐 **UserService.java** - Authentication and user management

### ✅ Controllers
- **AuthController** - Login, signup, logout
- **FlightController** - Flight search pages
- **BookingController** - Booking management
- **DashboardController** - User dashboard
- **PaymentController** - Payment processing
- **FlightApiController** - REST API for flights
- **AIAssistantApiController** - REST API for AI chat

### ✅ Templates (Thymeleaf HTML)
- 🔑 `login.html` - User login page
- 📝 `signup.html` - User registration page
- 🔍 `search.html` - Flight search interface
- ✈️ `flight-results.html` - Search results display
- 📊 `dashboard.html` - User dashboard with bookings
- 💳 `payment.html` - Payment processing page
- ✅ `payment-success.html` - Payment confirmation

### ✅ Configuration
- **SecurityConfig.java** - Spring Security setup
- **CustomUserDetailsService.java** - User authentication
- **WebConfig.java** - Web MVC configuration
- **application.properties** - Application settings
- **pom.xml** - Maven dependencies

### ✅ Utilities
- **DateUtil.java** - Date formatting utilities
- **StringUtil.java** - String and number formatting
- **SessionUtil.java** - Session management (replaces localStorage)

### ✅ Static Resources
- 🎨 `css/style.css` - Custom stylesheets
- ⚡ `js/app.js` - JavaScript utilities and AJAX

## 🚀 How to Run

### Prerequisites
- **Java 17** or higher
- **Maven 3.6+** (or use the Maven wrapper)
- **IDE** (IntelliJ IDEA, Eclipse, or VS Code with Java extensions)

### Method 1: Using Maven Command Line

```bash
# Navigate to project directory
cd "c:\Users\Dhruva Sai\OneDrive\Documents\oops proj"

# Build the project
mvn clean install

# Run the application
mvn spring-boot:run
```

### Method 2: Using Maven Wrapper (Windows)

```bash
# Build and run
.\mvnw.cmd spring-boot:run
```

### Method 3: Using IDE (IntelliJ IDEA / Eclipse)

1. Open the project folder in your IDE
2. Wait for Maven to download dependencies
3. Locate `FlightBookingApplication.java`
4. Right-click → **Run 'FlightBookingApplication'**

### Method 4: Build JAR and Run

```bash
# Build JAR file
mvn clean package

# Run the JAR
java -jar target/flight-booking-1.0.0.jar
```

## 🌐 Access the Application

Once started, access the application at:

- **Main Application**: http://localhost:8080
- **Login Page**: http://localhost:8080/login
- **Sign Up**: http://localhost:8080/signup
- **H2 Database Console**: http://localhost:8080/h2-console
  - JDBC URL: `jdbc:h2:mem:skybookdb`
  - Username: `sa`
  - Password: (leave blank)

## 📁 Project Structure

```
oops proj/
├── src/
│   ├── main/
│   │   ├── java/com/skybook/
│   │   │   ├── FlightBookingApplication.java   # Main application class
│   │   │   ├── config/                          # Configuration classes
│   │   │   │   ├── SecurityConfig.java
│   │   │   │   ├── CustomUserDetailsService.java
│   │   │   │   └── WebConfig.java
│   │   │   ├── controller/                      # Web controllers
│   │   │   │   ├── AuthController.java
│   │   │   │   ├── FlightController.java
│   │   │   │   ├── BookingController.java
│   │   │   │   ├── DashboardController.java
│   │   │   │   ├── PaymentController.java
│   │   │   │   └── api/                         # REST API controllers
│   │   │   │       ├── FlightApiController.java
│   │   │   │       └── AIAssistantApiController.java
│   │   │   ├── dto/                             # Data Transfer Objects
│   │   │   │   ├── FlightSearchParams.java
│   │   │   │   ├── BookingRequest.java
│   │   │   │   └── PassengerDTO.java
│   │   │   ├── model/                           # JPA Entities
│   │   │   │   ├── Flight.java
│   │   │   │   ├── User.java
│   │   │   │   ├── Booking.java
│   │   │   │   └── Passenger.java
│   │   │   ├── repository/                      # JPA Repositories
│   │   │   │   ├── UserRepository.java
│   │   │   │   ├── FlightRepository.java
│   │   │   │   ├── BookingRepository.java
│   │   │   │   └── PassengerRepository.java
│   │   │   ├── service/                         # Business Logic
│   │   │   │   ├── FlightService.java
│   │   │   │   ├── BookingService.java
│   │   │   │   ├── AIAssistantService.java
│   │   │   │   └── UserService.java
│   │   │   └── util/                            # Utility classes
│   │   │       ├── DateUtil.java
│   │   │       ├── StringUtil.java
│   │   │       └── SessionUtil.java
│   │   └── resources/
│   │       ├── application.properties           # App configuration
│   │       ├── static/                          # Static resources
│   │       │   ├── css/style.css
│   │       │   └── js/app.js
│   │       └── templates/                       # Thymeleaf templates
│   │           ├── login.html
│   │           ├── signup.html
│   │           ├── search.html
│   │           ├── flight-results.html
│   │           ├── dashboard.html
│   │           ├── payment.html
│   │           └── payment-success.html
├── pom.xml                                      # Maven configuration
└── JAVA_CONVERSION_README.md                   # This file
```

## 🔧 Key Technologies Used

- **Spring Boot 3.2.0** - Main framework
- **Spring Data JPA** - Database operations
- **Spring Security** - Authentication & authorization
- **Thymeleaf** - Server-side templating
- **H2 Database** - In-memory database (dev)
- **Lombok** - Reduce boilerplate code
- **Maven** - Build tool
- **Tailwind CSS** - Styling (via CDN)

## 🔑 Features Implemented

### Authentication & Security
- ✅ User registration with password encryption
- ✅ Login with Spring Security
- ✅ Session management (replaces localStorage)
- ✅ Logout functionality
- ✅ Protected routes

### Flight Search
- ✅ Multi-airport search
- ✅ Date-based search
- ✅ Passenger and class selection
- ✅ Mock flight data generation
- ✅ Alternative dates suggestions
- ✅ Alternative routes suggestions

### Booking System
- ✅ Flight booking creation
- ✅ Passenger details management
- ✅ Seat assignment
- ✅ Booking reference generation
- ✅ View user bookings
- ✅ Booking status tracking

### AI Assistant
- ✅ Multilingual support (EN, HI, TA, BN)
- ✅ Context-aware responses
- ✅ Flight recommendations
- ✅ Price savings suggestions
- ✅ Eco-friendly options

### Payment Processing
- ✅ Multiple payment methods
- ✅ Payment status tracking
- ✅ Confirmation page

## 🗄️ Database Schema

The application uses JPA entities with automatic schema generation. Tables created:

- `users` - User accounts
- `flights` - Flight information
- `bookings` - Booking records
- `passengers` - Passenger details
- `booking_seats` - Seat assignments

## 🔄 Conversion Mapping

| React/TypeScript | Java Spring Boot |
|------------------|------------------|
| `FlightService.ts` | `FlightService.java` |
| `BookingService.ts` | `BookingService.java` |
| `AuthContext.tsx` | `SecurityConfig.java` + `UserService.java` |
| `localStorage.ts` | `SessionUtil.java` + HTTP Session |
| React Components | Thymeleaf Templates |
| `useState/useEffect` | Server-side rendering |
| Client-side routing | Spring MVC controllers |
| Supabase | H2 Database + JPA |

## 📝 Default Credentials

For testing, you can create an account via `/signup` or use any credentials you create.

## 🛠️ Development Tips

### Modify Port
Edit `application.properties`:
```properties
server.port=8081
```

### Enable Hot Reload
Spring DevTools is included - changes to Java files trigger automatic restart.

### Switch Database
Replace H2 with PostgreSQL/MySQL in `pom.xml` and update `application.properties`.

### View Database
Access H2 Console at http://localhost:8080/h2-console

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Change port in application.properties or kill the process
netstat -ano | findstr :8080
taskkill /PID <PID> /F
```

### Maven Build Fails
```bash
# Clean and rebuild
mvn clean install -U
```

### Lombok Not Working
- Install Lombok plugin in IDE
- Enable annotation processing in IDE settings

## 📚 API Endpoints

### Web Pages
- `GET /` - Redirect to search
- `GET /login` - Login page
- `GET /signup` - Registration page
- `GET /search` - Flight search page
- `POST /flights/search` - Search flights
- `GET /dashboard` - User dashboard
- `POST /bookings/create` - Create booking
- `GET /payment` - Payment page
- `POST /payment/process` - Process payment

### REST API
- `POST /api/flights/search` - Search flights (JSON)
- `GET /api/flights/alternative-dates` - Get alternative dates
- `GET /api/flights/alternative-routes` - Get alternative routes
- `POST /api/ai/chat` - Chat with AI assistant

## ✨ Next Steps

1. **Database Migration**: Switch from H2 to PostgreSQL/MySQL for production
2. **Real Payment Gateway**: Integrate Razorpay/Stripe
3. **Email Service**: Add booking confirmation emails
4. **Flight API Integration**: Replace mock data with real flight APIs
5. **Enhanced Security**: Add CSRF protection, rate limiting
6. **Docker Support**: Create Dockerfile for containerization
7. **Unit Tests**: Add comprehensive test coverage
8. **CI/CD**: Set up GitHub Actions or Jenkins

## 📞 Support

For issues or questions about this Java conversion, refer to:
- Spring Boot Documentation: https://spring.io/projects/spring-boot
- Thymeleaf Documentation: https://www.thymeleaf.org/
- Spring Security Guide: https://spring.io/guides/gs/securing-web/

---

**Status**: ✅ All major features converted successfully!

**Conversion Date**: October 25, 2025

**Technology Stack**: Java 17 + Spring Boot 3.2.0 + Thymeleaf + JPA + H2
