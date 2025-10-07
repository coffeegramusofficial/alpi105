# Электроправо (ElectroLaw) - AI Legal Assistant

## Overview

Электроправо is a professional AI-powered legal assistant designed for Russian law students and practicing lawyers. The application provides intelligent legal consultation across four specialized modes: topic-based answers, quick reports, legal analysis, and practice analysis. Built with a modern React frontend and Express backend, it leverages a free LLM API from apifreellm.com to deliver structured, authoritative legal guidance with references to Russian Federation legislation. Responses are formatted with markdown support for better readability.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server
- Wouter for lightweight client-side routing
- TanStack Query (React Query) for server state management and API caching

**UI Component System**
- Shadcn/ui component library with Radix UI primitives
- Tailwind CSS for styling with custom design tokens
- Theme system supporting light/dark modes with persistent user preferences
- Design guidelines based on hybrid Material Design/Apple HIG approach optimized for legal professionals

**State Management Pattern**
- React Context for global theme state
- TanStack Query for server state and API response caching
- Local component state for UI interactions
- Custom hooks for reusable logic (useToast, useIsMobile, useTheme)

**Key Design Decisions**
- Professional color palette emphasizing trust (blue primary) and clarity
- Enhanced dark mode readability with subtle blue-gray text tones (210 20% 90%)
- Typography hierarchy optimized for legal text readability (Inter font family)
- Responsive design with mobile-first approach
- Component-based architecture with strict separation of concerns
- Real-time UI feedback: character counter and animated elapsed time during processing
- Rich text rendering: Markdown parsing for formatted responses (bold, headers, lists)

### Backend Architecture

**Server Framework**
- Express.js with TypeScript for the REST API
- ESM module system for modern JavaScript support
- Custom middleware for request logging and error handling
- Development/production environment separation

**API Structure**
- Single `/api/chat` POST endpoint for AI interactions
- Zod schema validation for request/response type safety
- Structured error handling with appropriate HTTP status codes
- Request validation using shared schema definitions

**AI Integration Pattern**
- Groq API with Llama 3.3 70B model for fast, high-quality responses
- Four distinct legal consultation modes with tailored system prompts:
  - `topic`: Direct legal question answers
  - `report`: Structured legal reports
  - `laws`: Legislative analysis with specific article references
  - `practice`: Judicial practice and case law analysis
- Markdown formatting support: **bold**, ## headings, - lists
- Secure API key management via Replit Secrets (GROQ_API_KEY)
- Token limits: up to 4096 output tokens
- Temperature: 0.7 for balanced creativity and accuracy
- Real-time elapsed time counter during request processing

**Rationale**: Single endpoint with mode switching provides simpler API surface while maintaining flexibility for different legal consultation types.

### Data Storage Solutions

**Current Implementation**
- In-memory storage using Map data structures (MemStorage class)
- User entity schema defined with Drizzle ORM
- PostgreSQL configuration prepared but not yet connected

**Database Schema Design**
- Users table with UUID primary keys and unique username constraint
- Drizzle ORM for type-safe database queries
- Migration system configured for schema versioning
- Neon serverless PostgreSQL driver integration ready

**Planned Architecture**
- Session-based storage using connect-pg-simple
- Potential for conversation history persistence
- User authentication system foundation in place

**Design Decision**: Started with in-memory storage for rapid development, with clear migration path to PostgreSQL for production persistence.

### External Dependencies

**AI Services**
- Groq API with Llama 3.3 70B model for natural language processing and legal consultation
- Fast inference speeds (significantly faster than traditional LLM APIs)
- Secure API key management via environment variables
- Error handling for API failures with user-friendly error messages in Russian

**Database Services**
- Neon Serverless PostgreSQL (configured, not yet connected)
- Connection pooling via @neondatabase/serverless
- Drizzle ORM as the query builder and type system

**UI Component Libraries**
- Radix UI primitives for accessible, unstyled components
- Lucide React for consistent iconography
- React Hook Form with Zod resolvers for form validation
- CMDK for command palette functionality

**Development Tools**
- Replit-specific Vite plugins for runtime error overlay and development banner
- TypeScript for static type checking across the entire stack
- PostCSS with Tailwind for CSS processing

**Font Services**
- Google Fonts for Inter (primary UI font)
- JetBrains Mono for code/legal citations (configured in design guidelines)

**Design Rationale**: External dependencies chosen for reliability, type safety, and professional UI/UX requirements of legal software. Groq API selected for exceptional inference speed and high-quality responses from Llama 3.3 70B model, ensuring fast and accurate legal consultation.