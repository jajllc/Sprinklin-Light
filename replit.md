# SPRINKLIN' LIGHT WORLDWIDE

## Overview

A nonprofit community platform for "Globe Changers Kidz" - a youth-led kindness initiative founded by an 8-year-old. The application supports two main programs: **SMILE BOX** (gift boxes for children and adults in need) and **Operation Propagating Smiles** (spreading kindness through community action). The platform includes a public-facing website with program information, photo galleries, a directory registration system, and an admin panel for managing submissions.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight client-side routing)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS v4 with shadcn/ui component library (New York style)
- **Animations**: Framer Motion for page transitions and interactions
- **Build Tool**: Vite with custom plugins for Replit integration

### Backend Architecture
- **Runtime**: Node.js with Express
- **API Pattern**: RESTful JSON APIs under `/api/*` prefix
- **Authentication**: Replit Auth via OpenID Connect with Passport.js
- **Session Management**: PostgreSQL-backed sessions using connect-pg-simple

### Data Storage
- **Database**: PostgreSQL via Drizzle ORM
- **Schema Location**: `shared/schema.ts` (shared between client and server)
- **Tables**:
  - `users` - Authenticated user profiles from Replit Auth
  - `sessions` - Session storage for authentication
  - `registrations` - Directory submissions (personal and company types)

### Key Design Patterns
- **Monorepo Structure**: Client (`client/`), server (`server/`), and shared code (`shared/`)
- **Path Aliases**: `@/` for client source, `@shared/` for shared modules, `@assets/` for attached assets
- **Schema Validation**: Zod with drizzle-zod for type-safe API validation
- **Production Build**: esbuild bundles server with allowlisted dependencies for faster cold starts

### Page Structure
- `/` - Home page with globe menu navigation
- `/smile-box` - SMILE BOX program details and photo gallery
- `/propagating-smiles` - Propagating Smiles program page
- `/directory` - Registration form for individuals and companies
- `/admin` - Protected admin panel for viewing registrations

## External Dependencies

### Database
- **PostgreSQL**: Primary database accessed via `DATABASE_URL` environment variable
- **Drizzle ORM**: Type-safe database queries with automatic migrations via `drizzle-kit push`

### Authentication
- **Replit Auth**: OpenID Connect provider at `https://replit.com/oidc`
- **Required Environment Variables**:
  - `DATABASE_URL` - PostgreSQL connection string
  - `SESSION_SECRET` - Secret for session encryption
  - `REPL_ID` - Automatically provided by Replit

### UI Components
- **shadcn/ui**: Pre-built accessible components using Radix UI primitives
- **Lucide React**: Icon library
- **Embla Carousel**: Image carousel functionality

### Development Tools
- **Replit Plugins**: Cartographer, dev banner, and runtime error overlay for development experience
- **Custom Vite Plugin**: `vite-plugin-meta-images` for OpenGraph image handling