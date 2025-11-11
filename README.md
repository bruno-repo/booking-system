# Beauty Center Booking System

A multi-tenant booking system MVP built with Next.js, React, and TypeScript. This application allows clients to view beauty center services and book appointments through an intuitive interface.

## Features

- **Multi-tenant Support**: Each beauty center has its own landing page accessible via `/[center]` route
- **Service Listing**: Display services with name, duration, price, and description
- **Booking System**: Complete booking form with validation for name, email, date, and time
- **Data Persistence**: Bookings are stored in browser LocalStorage
- **Professional UI**: Modern, responsive design using TailwindCSS
- **Loading States**: Smooth loading indicators during API calls
- **Error Handling**: Comprehensive error messages and validation feedback
- **Booking Confirmation**: Detailed confirmation page after successful booking

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **State Management**: React Hooks (useState, useEffect)
- **Data Storage**: LocalStorage (simulated API with artificial delay)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository or extract the project files:
```bash
cd booking-system
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
npm start
```

## Project Structure

```
booking-system/
├── app/
│   ├── [center]/          # Dynamic route for center pages
│   │   └── page.tsx       # Center landing page
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/
│   ├── BookingConfirmation.tsx  # Booking success component
│   ├── BookingForm.tsx          # Booking form with validation
│   ├── BookingModal.tsx         # Modal wrapper for booking
│   ├── ErrorMessage.tsx         # Error display component
│   ├── LoadingSpinner.tsx       # Loading indicator
│   └── ServiceCard.tsx          # Service display card
├── lib/
│   └── api.ts             # API simulation functions
├── types/
│   └── index.ts           # TypeScript type definitions
└── README.md
```

## Usage

### Accessing Centers

- Home page: Navigate to `/` to see available centers
- Center 1: Navigate to `/center1` (Glamour Beauty Salon)
- Center 2: Navigate to `/center2` (Serenity Spa & Wellness)

### Booking Process

1. Visit a center's landing page
2. Browse available services
3. Click "Book Now" on any service
4. Fill out the booking form:
   - Full Name (required)
   - Email Address (required, validated)
   - Date (required, must be in the future)
   - Time (required, must be in the future)
5. Submit the form
6. View booking confirmation with all details

### Validation Rules

- **Name**: Required, non-empty
- **Email**: Required, must be valid email format
- **Date**: Required, must be today or in the future
- **Time**: Required, must be in the future (when combined with selected date)

## Technical Decisions

### Architecture

- **App Router**: Used Next.js 14 App Router for modern routing and server components support
- **Client Components**: Used "use client" directive where interactivity is needed
- **TypeScript**: Full type safety throughout the application
- **Component-based**: Modular, reusable components for maintainability

### API Simulation

- **Artificial Delay**: All API calls include a 1.5-second delay to simulate real-world conditions
- **LocalStorage**: Bookings are persisted in browser LocalStorage
- **Error Handling**: Proper error handling with user-friendly messages

### State Management

- React Hooks (useState, useEffect) for local component state
- No external state management library (not needed for MVP scope)

### Styling

- **TailwindCSS**: Utility-first CSS framework for rapid development
- **Responsive Design**: Mobile-first approach with breakpoints
- **Accessibility**: Semantic HTML and proper form labels

## Assumptions

1. **Time Zones**: All dates and times are handled in the user's local timezone
2. **Business Hours**: No business hours validation (assumes 24/7 availability)
3. **Availability**: No real-time availability checking (all slots are available)
4. **Email Confirmation**: Email sending is simulated (no actual emails sent)
5. **Center Data**: Center information is hardcoded (would come from database in production)

## Unimplemented Features

The following features were not implemented due to MVP scope:

- User authentication and accounts
- Real-time availability checking
- Business hours validation
- Calendar view for date selection
- Recurring appointments
- Booking cancellation/modification
- Email notifications (actual sending)
- Admin dashboard for managing bookings
- Payment integration
- Service categories/filtering
- Search functionality
- Reviews and ratings

## Future Enhancements

With more time, I would implement:

1. **Backend Integration**: Real API endpoints with database
2. **Authentication**: User accounts and login system
3. **Availability System**: Real-time slot availability checking
4. **Calendar Integration**: Visual calendar for date selection
5. **Email Service**: Actual email notifications using services like SendGrid
6. **Admin Panel**: Dashboard for centers to manage bookings
7. **Payment Gateway**: Integration with Stripe or similar
8. **Mobile App**: React Native version for mobile users
9. **Analytics**: Booking analytics and reporting
10. **Multi-language Support**: Internationalization (i18n)








