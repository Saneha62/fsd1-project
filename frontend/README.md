# CineVerse - React Static UI

A mock movie booking frontend built with React and React Router. This project implements a static UI with multi-role navigation for customer, theatre owner, and admin flows using hardcoded mock data.

## Features

- Login and Register screens
- Customer dashboard with movie catalog and booking flow
- Location, theatre, screen, showtime, seat selection, and booking summary pages
- Booking confirmation, profile, settings, and history screens
- Theatre owner module: dashboard, add/edit movie, manage shows, bookings, screen management, seat layout
- Admin module: dashboard, manage users, manage theatres, approve requests, system overview
- Reusable components: Navbar, Sidebar, MovieCard, Seat, ProtectedRoute, Modal
- React Router for page navigation and protected routes
- Static mock data for all screens

## Folder Structure

- `src/`
  - `components/` - reusable UI elements
  - `contexts/` - authentication context for protected routes
  - `data/` - static mock data
  - `pages/` - all route screens
  - `styles.css` - global app styling

## Run Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start development server:
   ```bash
   npm run dev
   ```
3. Open the local URL shown in the terminal.

## Notes

- This app uses only static data and no backend integration.
- Navigation is fully implemented using React Router.
- Protected routes are simulated with a mock authentication context.
