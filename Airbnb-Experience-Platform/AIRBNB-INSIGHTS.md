# AIRBNB-INSIGHTS

## Project Summary
This project is a demo “Airbnb Experience” style app built with React + TypeScript.
It supports browsing properties, viewing details, booking (demo), wishlist, trips, and profile.

## Features Implemented
- Property search with filters (location, min/max price, sorting)
- Property details page (gallery, details, map placeholder)
- Demo booking flow with price calculation
- Reviews: add + list reviews
- Wishlist page
- Trips page
- Toast notifications
- Error boundary and reusable UI components (Modal, Button, Spinner)

## State Management Approach
- React state (useState/useMemo) for UI and local interactions
- Toast state managed via Context Provider
- Wishlist persisted using `useLocalStorage` hook to prevent data loss on refresh

## TypeScript Migration
- Pages and components converted from JSX to TSX
- Props/state typed
- Shared types added to improve reliability and editor support

## Limitations / Future Improvements
- Replace map placeholder with real map (store lat/lng in property data)
- Add dark/light mode with persisted theme preference
- Add basic login / user switch
- Add API-backed properties instead of local demo data


## Screenshots

### Search Page
![Search Page](screenshots/image.png)

### Property Page
![Property Page](screenshots/image2.png)

### Wishlist Page
![Wishlist Page](screenshots/image3.png)

### Trips Page
![Profile Page](screenshots/image4.png)

### Profile Page
![Filter Page](screenshots/image5.png)
