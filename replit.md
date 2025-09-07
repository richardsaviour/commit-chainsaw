# Overview

The Tribe of Richard is a creative agency landing page built as a full-stack application. This is a modern web application showcasing a creative agency's services, approach, and client testimonials. The application features a visually appealing single-page website with smooth scrolling navigation, contact form functionality, and a complete backend API for handling contact submissions.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The frontend is built using React with TypeScript and follows a component-based architecture:

- **Framework**: React 18 with TypeScript for type safety
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **UI Components**: Radix UI primitives with shadcn/ui component library
- **Animations**: Framer Motion for smooth animations and scroll-triggered effects
- **State Management**: TanStack Query (React Query) for server state management
- **Build Tool**: Vite for fast development and optimized production builds

The application uses a single-page design with smooth scrolling navigation between sections. Components are organized into layout components (navigation, footer) and section components (hero, manifesto, services, etc.).

## Backend Architecture
The backend follows a RESTful API pattern using Express.js:

- **Framework**: Express.js with TypeScript
- **Storage**: In-memory storage implementation with interface for future database integration
- **API Design**: RESTful endpoints for contact form submissions
- **Validation**: Zod schemas for request validation
- **Error Handling**: Centralized error handling middleware

The backend is designed with an abstraction layer (IStorage interface) to easily switch from in-memory storage to a database implementation.

## Data Layer
Currently uses in-memory storage but is architected for easy migration to PostgreSQL:

- **Schema Definition**: Drizzle ORM schemas defined for PostgreSQL
- **Type Safety**: TypeScript types generated from Drizzle schemas
- **Validation**: Zod schemas for runtime validation of data
- **Storage Interface**: Abstract storage interface allows switching storage implementations

## Development and Build Configuration
The project uses a monorepo structure with shared types and schemas:

- **Monorepo Structure**: Shared directory for common types and schemas
- **Path Aliases**: TypeScript path mapping for clean imports
- **Development Server**: Vite dev server with Express API integration
- **Production Build**: Separate builds for client (Vite) and server (esbuild)

## UI/UX Design System
The application implements a comprehensive design system:

- **Typography**: Multiple font families (Montserrat, Inter, Geist Mono)
- **Color System**: CSS custom properties with light/dark theme support
- **Component Library**: Full shadcn/ui implementation with Radix UI primitives
- **Responsive Design**: Mobile-first responsive design with Tailwind breakpoints
- **Accessibility**: ARIA labels and semantic HTML structure

# External Dependencies

## Core Framework Dependencies
- **React Ecosystem**: React 18, React DOM, TanStack Query for state management
- **Express.js**: Backend server framework with TypeScript support
- **Wouter**: Lightweight routing library for client-side navigation

## UI and Styling
- **Tailwind CSS**: Utility-first CSS framework with PostCSS processing
- **Radix UI**: Accessible component primitives for complex UI components
- **Framer Motion**: Animation library for smooth transitions and scroll effects
- **Lucide React**: Icon library for consistent iconography

## Data and Validation
- **Drizzle ORM**: Type-safe ORM configured for PostgreSQL
- **Zod**: Schema validation library for runtime type checking
- **@neondatabase/serverless**: PostgreSQL client for serverless environments

## Development Tools
- **Vite**: Build tool with React plugin and development server
- **TypeScript**: Static type checking for both client and server
- **ESBuild**: Fast JavaScript bundler for server-side builds
- **tsx**: TypeScript execution for development server

## Database Integration
The application is configured for PostgreSQL integration:
- **Drizzle Kit**: Database migrations and schema management
- **Connection**: Environment variable-based database URL configuration
- **Session Storage**: Connect-pg-simple for PostgreSQL session storage

## Fonts and Assets
- **Google Fonts**: Montserrat, Inter, DM Sans, Fira Code, Geist Mono
- **Unsplash**: External image hosting for high-quality photography