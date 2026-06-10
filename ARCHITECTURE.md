# Code Architecture & Organization

## 📐 Architecture Overview

The project follows **Clean Architecture** principles with separation of concerns:

```
Presentation Layer (UI Components)
         ↓
State Management Layer (React Query, Zustand)
         ↓
API Services Layer (Axios, typed endpoints)
         ↓
Backend API (FastAPI)
```

## 📁 Directory Structure Details

### `/src/app` - Next.js Pages & Routes

**App Router Structure** (Next.js 13+):
```
app/
├── layout.tsx              Main layout wrapper
├── page.tsx                Homepage (/)
├── globals.css             Global styles
├── providers.tsx           App providers (Query, Toaster)
└── dataset/
    ├── page.tsx            Dataset list (/dataset)
    └── [id]/
        └── page.tsx        Audio detail (/dataset/:id)
```

**Routing Rules:**
- Dynamic routes use brackets: `[id]`
- File-based routing system
- Automatic code splitting per route

### `/src/components` - React Components

```
components/
├── ui/                     Base UI library
│   ├── card.tsx           Card component with header/content/footer
│   ├── button.tsx         Button with variants (default, outline, ghost)
│   ├── input.tsx          Text input with focus states
│   ├── badge.tsx          Badge with color variants
│   ├── skeleton.tsx       Skeleton loading state
│   ├── tabs.tsx           Tab navigation component
│   ├── select.tsx         Dropdown select component
│   └── scroll-area.tsx    Scrollable container
│
├── layout/                App layout components
│   ├── header.tsx         Navigation header with theme toggle
│   └── footer.tsx         App footer
│
├── search/                Search-specific components
│   ├── audio-upload.tsx   Drag-drop file upload zone
│   └── search-results.tsx  Search results grid with cards
│
├── audio/                 Audio-related components
│   └── audio-player.tsx   HTML5 audio player with controls
│
├── dataset/               Dataset browser components
│   ├── audio-list.tsx     List view with pagination
│   └── audio-item.tsx     Individual audio card item
│
└── common/                Shared utility components
    ├── health-status.tsx  API health indicator widget
    ├── error-boundary.tsx Error boundary wrapper
    └── breadcrumb.tsx     Breadcrumb navigation
```

**Component Organization:**
- UI components are reusable and unstyled-first
- Feature components combine multiple UI components
- Smart vs Dumb component pattern
- Props drilling minimized with context/hooks

### `/src/services` - API Integration

```
services/
├── api.ts                 Axios instance with interceptors
│   - Base URL configuration
│   - Error handling
│   - Response formatting
│
├── audio.service.ts       Audio-related endpoints
│   - getAudioList(params)
│   - getAudioById(id)
│   - searchSimilarSounds(file, topK)
│
└── search.service.ts      Search endpoints
    - search(file, topK)
    - getHealth()
```

**API Layer Pattern:**
- Single Axios instance with global config
- Centralized error handling
- Typed API calls
- Service classes for organization

### `/src/hooks` - Custom React Hooks

```
hooks/
├── useHealth.ts           API health check
│   - Polls every 30 seconds
│   - Returns { data, isLoading, error }
│
├── useAudioList.ts        Audio list and detail fetching
│   - useAudioList(params)
│   - useAudioDetail(id)
│   - Automatic refetching based on params
│
└── useSearch.ts           Search mutation hook
    - Handles file upload and search
    - Loading and error states
    - Result caching
```

**Hook Patterns:**
- All hooks prefixed with `use`
- Client-side only (marked with `'use client'`)
- React Query for server state
- Zustand for client state

### `/src/types` - TypeScript Definitions

```
types/
├── api.ts                 Common API types
│   - ApiResponse<T>
│   - PaginatedResponse<T>
│   - ApiError class
│   - HealthCheckResponse
│
├── audio.ts               Audio and bird types
│   - AudioFile interface
│   - BirdMetadata interface
│   - Taxonomy interface
│   - AudioListParams interface
│
└── search.ts              Search-specific types
    - SearchResult interface
    - SearchResponse interface
    - SearchParams interface
    - SearchState interface
```

**Type Philosophy:**
- Export interfaces, not types
- Separate concerns by domain
- Reusable generic types
- Strict null checks enabled

### `/src/lib` - Utility Functions

```
lib/
├── utils.ts               Core utility functions
│   - cn() - Tailwind class merging
│   - formatFileSize()
│   - formatDuration()
│   - formatDate()
│   - isValidAudioFile()
│   - distanceToSimilarity()
│   - debounce()
│   - Color helpers for status/rank
│
├── query-client.ts        React Query configuration
│   - Default options for queries
│   - Stale time: 5 minutes
│   - Cache time: 10 minutes
│   - Retry logic
│
└── toast.ts               Toast notification helpers
    - showSuccessToast()
    - showErrorToast()
    - showLoadingToast()
```

**Utility Organization:**
- Pure functions with no side effects
- Prefix with domain (format, validate, get)
- Well-documented with comments
- Reusable across components

### `/src/store` - State Management

```
store/
└── theme.ts               Zustand theme store
    - isDark: boolean
    - toggleTheme(): void
    - setTheme(isDark): void
    - Persisted to localStorage
```

**Store Pattern:**
- Zustand for lightweight state
- React Query for server state
- Minimal client state
- Persistence middleware for theme

## 🔄 Data Flow

### Search Feature Flow
```
User uploads file
       ↓
AudioUpload component validates
       ↓
useSearch() hook mutation triggered
       ↓
searchService.search() via API
       ↓
SearchResults component renders
       ↓
User can play audio or view details
```

### Dataset Browser Flow
```
User navigates to /dataset
       ↓
useAudioList() hook queries API
       ↓
AudioList component fetches with pagination
       ↓
AudioItem components render in grid
       ↓
User clicks item → navigates to /dataset/[id]
       ↓
useAudioDetail() fetches specific audio
       ↓
Detail page renders with full metadata
```

## 🎯 Component Communication

### Props Drilling Prevention
```typescript
// ❌ Too many props
<Parent>
  <Child user={user}>
    <GrandChild user={user}>
      <GreatGrandChild user={user} />
    </GrandChild>
  </Child>
</Parent>

// ✅ Use hooks instead
function GrandChild() {
  const { useUserStore } = useStore()
  // Access user directly
}
```

### State Flow
- **Server State**: React Query (API data)
- **Client State**: Zustand (theme, user preferences)
- **Component State**: useState (form inputs, UI state)

## 🔐 Type Safety

### Strict TypeScript Configuration
```json
{
  "compilerOptions": {
    "strict": true,
    "strictNullChecks": true,
    "noImplicitAny": true,
    "noImplicitThis": true
  }
}
```

### Type Patterns Used
```typescript
// Generic types
interface ApiResponse<T> {
  data: T
  success: boolean
}

// Union types for status
type Status = 'pending' | 'success' | 'error'

// Optional properties
interface Audio {
  id: string
  image_url?: string  // Optional
}

// Function types for callbacks
type SetValue = (value: string) => void
```

## 🎨 Styling Architecture

### Layered Styling
1. **Base Layer** (@tailwind base)
   - HTML reset
   - Font definitions
   - CSS variables

2. **Components Layer** (@tailwind components)
   - Reusable component classes
   - `.gradient-text`, `.glass-effect`

3. **Utilities Layer** (@tailwind utilities)
   - Tailwind utility classes
   - Responsive modifiers

### Theme System
```typescript
// Dark mode support
<div className="
  bg-white dark:bg-slate-950
  text-slate-900 dark:text-slate-50
">
  Works in both themes
</div>
```

## 🔄 API Error Handling

### Centralized Error Management
```typescript
// api.ts - Global interceptor
api.interceptors.response.use(
  response => response,
  error => {
    // Transform API errors to ApiError
    throw new ApiError(status, code, message)
  }
)

// Component usage
try {
  const data = await service.fetch()
} catch (error) {
  if (error instanceof ApiError) {
    showErrorToast(error.message)
  }
}
```

## 📊 Performance Optimization

### Image Optimization
```typescript
import Image from 'next/image'

// Automatic quality detection, srcset, lazy loading
<Image
  src={url}
  alt={description}
  fill
  className="object-cover"
/>
```

### Code Splitting
- Dynamic imports for heavy components
- Route-based code splitting
- Component lazy loading

### Caching Strategy
```typescript
// React Query caching
staleTime: 1000 * 60 * 5   // 5 minutes before stale
gcTime: 1000 * 60 * 10     // Keep 10 minutes in cache
```

## 🧪 Testing (Optional Setup)

### Recommended Testing Structure
```typescript
// __tests__/components/Button.test.tsx
import { render, screen } from '@testing-library/react'
import { Button } from '@/components/ui/button'

describe('Button Component', () => {
  it('renders with children', () => {
    render(<Button>Click me</Button>)
    expect(screen.getByText('Click me')).toBeInTheDocument()
  })
})
```

## 🚀 Performance Metrics

### Recommended Targets
- **Lighthouse Score**: > 90
- **First Contentful Paint (FCP)**: < 1.8s
- **Largest Contentful Paint (LCP)**: < 2.5s
- **Core Web Vitals**: Green

## 📝 Code Style Guidelines

### Naming Conventions
```typescript
// Components: PascalCase
export function MyComponent() {}

// Hooks: camelCase with 'use' prefix
export function useMyHook() {}

// Files: kebab-case or matching component name
// my-component.tsx
// useMyHook.ts

// Constants: UPPER_SNAKE_CASE
const MAX_FILE_SIZE = 10 * 1024 * 1024

// Private variables: _camelCase
private _cache: Map<string, unknown>
```

### Code Organization
```typescript
// 1. Imports (React, Next, third-party, local)
import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'

// 2. Types/Interfaces
interface Props {
  title: string
}

// 3. Component
export function Component({ title }: Props) {
  return <div>{title}</div>
}
```

---

This architecture ensures:
- ✅ Scalability - Easy to add new features
- ✅ Maintainability - Clear organization
- ✅ Testability - Isolated concerns
- ✅ Performance - Optimized rendering
- ✅ Type Safety - Full TypeScript coverage
