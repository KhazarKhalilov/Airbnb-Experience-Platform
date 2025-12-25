# Welcome to 02 Modern React Fundamentals
***

## Task
Build a **mini Airbnb Experience Platform** using **Modern React fundamentals** and **React Router**.

Build a **mini Airbnb Experience Platform** using **Modern React fundamentals** and **React Router**.

The challenge is to:
- Structure the project like a real app (**pages + feature-based components**)
- Implement routing for multiple screens:
  - `/` Search
  - `/property/:id` Property details
  - `/wishlist` Wishlist
  - `/trips` Trips / bookings history
  - `/profile` Profile
- Use **component composition** (search, property, booking, user, shared components)
- Handle **state** with React hooks (`useState`, `useMemo`) and pass data through props
- Render data from `src/data/data.js` (properties, users, bookings, reviews, saved searches)
- Create a clean UI with **Airbnb-style CSS** (cards, nav, gallery, sticky booking panel, etc.)




## Description
I built a small Airbnb-style marketplace UI using **React + Vite**.

How it works:
- **SearchPage** filters and displays properties using:
  - `SearchFilters` (location + price + sort)
  - `SearchResults` (list of property cards)
  - `MapView` (demo map panel)
  - `SavedSearches` (quick apply saved search)
- **PropertyPage** uses `useParams()` to load a property by `id` and shows:
  - `PropertyGallery` (main image + thumbnails)
  - `PropertyDetails` (description, amenities)
  - `PropertyMap` (map placeholder)
  - `PropertyReviews` + `ReviewSystem` (add and view reviews)
  - `BookingForm` (dates, guests, price breakdown, payment demo)
- **WishlistPage** shows saved properties and allows removing items
- **TripsPage** shows booking history and links back to the property
- **ProfilePage** shows user details + saved searches

The UI is styled to resemble Airbnb’s layout: clean white background, rounded cards, soft shadows, sticky booking card, and a navigation bar.



## Installation
Clone the repository and install dependencies:
```bash
npm install
```

## Usage
Run the development server:
npm run dev

### The Core Team

Khazar Khalilov

<span><i>Made at <a href='https://qwasar.io'>Qwasar SV -- Software Engineering School</a></i></span>
<span><img alt='Qwasar SV -- Software Engineering School's Logo' src='https://storage.googleapis.com/qwasar-public/qwasar-logo_50x50.png
' width='20px' /></span>