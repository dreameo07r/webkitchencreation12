# Kriti Kreations - Modular Kitchen Price Calculator

## Project Overview

This is a React-based web application for calculating modular kitchen prices. The application consists of two main sections:

1. **Login Panel** - Secure authentication for admin access
2. **Admin Dashboard** - Multi-step kitchen price calculator

## Features

### Login Panel
- Secure login interface with username and password
- Protected routes requiring authentication
- Demo credentials:
  - Username: `admin`
  - Password: `admin123`

### Admin Dashboard
The admin panel includes a 5-step kitchen calculator:

1. **Kitchen Layout Selection**
   - L-shaped
   - U-shaped
   - Straight
   - Parallel

2. **Measurements Input**
   - Length, Width, and Height in feet

3. **Package Selection**
   - Basic Package (₹45,000)
   - Premium Package (₹75,000) - Most Popular
   - Luxury Package (₹1,20,000)

4. **Accessories Selection**
   - Kitchen Chimney (₹15,000)
   - Gas Hob (₹8,000)
   - Premium Sink (₹5,000)
   - Storage Solutions (₹12,000)
   - LED Lighting (₹6,000)
   - Glass Backsplash (₹10,000)

5. **Get Quote**
   - Complete summary of selections
   - Total price calculation
   - Contact form for estimate request

## Tech Stack

- **React 19.1.0** - UI Framework
- **Vite 7.0.4** - Build tool
- **React Router DOM** - Routing
- **Tailwind CSS 4.2.0** - Styling
- **ESLint** - Code linting

## Project Structure

```
Kitchenreations/
├── src/
│   ├── components/
│   │   ├── Login.jsx
│   │   ├── AdminDashboard.jsx
│   │   └── steps/
│   │       ├── KitchenLayout.jsx
│   │       ├── Measurements.jsx
│   │       ├── Package.jsx
│   │       ├── Accessories.jsx
│   │       └── GetQuote.jsx
│   ├── App.jsx
│   ├── main.jsx
│   ├── App.css
│   └── index.css
├── package.json
└── vite.config.js
```

## Running the Application

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Access the Application**
   - Open browser and navigate to: `http://localhost:5173`
   - Login with demo credentials
   - Start using the kitchen calculator

## Usage Flow

1. Navigate to the application
2. Login using admin credentials
3. Select your kitchen layout
4. Enter kitchen measurements
5. Choose a package
6. Select desired accessories
7. Review quote and submit contact details

## Color Scheme

- Primary: Pink (#EC4899)
- Secondary: Fuchsia (#D946EF)
- Accents: Purple, Gray tones
- Background: Gradient combinations

## Contact Information

- **Phone**: +91-7978603683
- **Email**: info@kritikreations.in
- **Location**: A-7, 2nd Floor, Sector A, Mancheswar IE Road, Bhubaneswar, Odisha 751010

## Authentication

The application uses localStorage for session management. In a production environment, this should be replaced with a proper authentication system (JWT, OAuth, etc.).

## Future Enhancements

- Backend API integration
- Database for storing quotes
- Email notifications
- Payment gateway integration
- Advanced material selection
- 3D kitchen visualization
- User dashboard for tracking quotes

## License

Copyright © 2026 Kriti Kreations. All rights reserved.
