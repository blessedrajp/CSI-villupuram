# CSI Church Website

## Overview
This is a modern, fully responsive church website built for CSI Church using React, TypeScript, and Vite. The application features a clean, minimal design with a comprehensive set of pages including worship information, ministries, events, sermons, leadership profiles, and community resources. The site is designed to serve as a complete digital presence for the church community, providing both informational content and interactive features like contact forms and live streaming capabilities.

## User Preferences
Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **React + TypeScript**: Modern component-based architecture with type safety
- **Vite**: Fast build tool and development server with hot module replacement
- **Wouter**: Lightweight client-side routing library for navigation
- **TailwindCSS + Shadcn/UI**: Utility-first CSS framework with pre-built component library
- **TanStack React Query**: Server state management and data fetching
- **React Hook Form + Zod**: Form handling with schema validation

### Backend Architecture
- **Express.js**: RESTful API server with middleware support
- **Drizzle ORM**: Type-safe database ORM with PostgreSQL dialect
- **In-Memory Storage**: Development storage layer with planned PostgreSQL migration
- **API Routes**: RESTful endpoints for contacts, events, and sermons management

### Design System
- **Color Palette**: Primary green (#2E7D32), secondary amber (#FFC107), neutral backgrounds
- **Typography**: Poppins for headings, Roboto for body text via Google Fonts
- **UI Components**: Material Design-inspired with subtle shadows, rounded corners, and generous whitespace
- **Responsive Design**: Mobile-first approach with hamburger navigation and adaptive layouts

### Data Management
- **Static Content**: JSON files for events, sermons, leadership, ministries, and gallery
- **Dynamic Content**: Database-backed contact forms and content management
- **Schema Validation**: Zod schemas for type-safe data validation across client and server

### Key Features
- **Hero Slider**: Auto-rotating image carousel with overlay content
- **Live Streaming**: Countdown timer and live service integration
- **Photo Gallery**: Filterable image gallery with lightbox functionality
- **Contact System**: Form submission with server-side validation
- **Event Management**: Detailed event pages with categorization
- **Sermon Archive**: Media cards with video integration
- **Mobile Navigation**: Collapsible drawer navigation for mobile devices

## External Dependencies

### Core Framework Dependencies
- **React 18**: Component library with hooks and modern features
- **TypeScript**: Static type checking and enhanced developer experience
- **Vite**: Build tool with fast HMR and optimized production builds

### UI and Styling
- **TailwindCSS**: Utility-first CSS framework for rapid styling
- **Radix UI**: Accessible component primitives for complex UI elements
- **Lucide React**: Modern icon library with consistent design
- **Class Variance Authority**: Type-safe component variant management

### Data and Forms
- **TanStack React Query**: Server state management and caching
- **React Hook Form**: Performant form library with minimal re-renders
- **Zod**: Runtime type validation and schema definition
- **Date-fns**: Date manipulation and formatting utilities

### Database and ORM
- **Drizzle ORM**: Type-safe database toolkit with migration support
- **Drizzle Kit**: Database migration and schema management tools
- **@neondatabase/serverless**: Serverless PostgreSQL driver

### Development Tools
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing with Autoprefixer support
- **Replit Integration**: Development environment integration and error handling