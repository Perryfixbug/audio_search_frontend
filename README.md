# Bird Sound CBIR System - Frontend

A modern, production-ready Next.js frontend for the Bird Sound Content-Based Image Retrieval (CBIR) System. Built with cutting-edge technologies including Next.js 15, TypeScript, TailwindCSS, and Framer Motion.

## 🚀 Features

- **Real-time Audio Search**: Upload WAV, MP3, or OGG files to find similar bird sounds
- **Comprehensive Dataset Browser**: Browse and explore thousands of bird recordings
- **Detailed Audio Information**: View complete metadata, taxonomy, and bird information
- **Audio Playback**: Built-in audio player with volume and progress controls
- **API Health Monitoring**: Real-time API status and health checks
- **Dark Mode Support**: Full dark/light theme support with persistence
- **Responsive Design**: Mobile-first responsive layout for all devices
- **AI Dashboard Style**: Modern, aesthetic UI with glassmorphism effects
- **Production Ready**: Optimized for performance, accessibility, and SEO

## 📋 Prerequisites

- Node.js 18+ or higher
- npm or yarn package manager
- FastAPI backend running (default: http://localhost:8000)

## 🛠️ Installation

### 1. Clone the repository
```bash
git clone <repository-url>
cd frontend
```

### 2. Install dependencies
```bash
npm install
# or
yarn install
```

### 3. Configure environment variables

Create a `.env.local` file:
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

Or copy from example:
```bash
cp .env.example .env.local
```

### 4. Start the development server
```bash
npm run dev
# or
yarn dev
```

Navigate to [http://localhost:3000](http://localhost:3000)

## 📦 Project Structure

```
src/
├── app/                          # Next.js App Router
│   ├── page.tsx                 # Homepage - search interface
│   ├── layout.tsx               # Root layout
│   ├── globals.css              # Global styles
│   └── dataset/
│       ├── page.tsx             # Dataset browser
│       └── [id]/
│           └── page.tsx         # Audio detail page
│
├── components/
│   ├── ui/                      # Base UI components
│   │   ├── card.tsx
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── badge.tsx
│   │   ├── skeleton.tsx
│   │   ├── tabs.tsx
│   │   ├── select.tsx
│   │   └── scroll-area.tsx
│   ├── layout/                  # Layout components
│   │   ├── header.tsx
│   │   └── footer.tsx
│   ├── search/                  # Search-related components
│   │   ├── audio-upload.tsx     # Upload zone
│   │   └── search-results.tsx   # Results display
│   ├── audio/
│   │   └── audio-player.tsx     # Audio player
│   ├── dataset/
│   │   ├── audio-list.tsx       # Dataset list view
│   │   └── audio-item.tsx       # Individual audio item
│   └── common/
│       ├── health-status.tsx    # API health widget
│       ├── error-boundary.tsx   # Error boundary
│       └── breadcrumb.tsx       # Breadcrumb navigation
│
├── services/                    # API services
│   ├── api.ts                   # Axios instance & config
│   ├── audio.service.ts         # Audio API endpoints
│   └── search.service.ts        # Search API endpoints
│
├── hooks/                       # Custom React hooks
│   ├── useSearch.ts             # Search hook with mutations
│   ├── useAudioList.ts          # Audio list queries
│   └── useHealth.ts             # Health check queries
│
├── types/                       # TypeScript type definitions
│   ├── api.ts                   # API types
│   ├── audio.ts                 # Audio/bird types
│   └── search.ts                # Search types
│
├── lib/                         # Utility functions
│   ├── utils.ts                 # Helper functions
│   ├── query-client.ts          # React Query config
│   └── toast.ts                 # Toast notifications
│
└── store/                       # Zustand stores
    └── theme.ts                 # Theme management
```

## 🎨 Tech Stack

### Core Framework
- **Next.js 15+** - React framework with App Router
- **React 19** - UI library
- **TypeScript 5** - Type safety

### Styling & UI
- **TailwindCSS 3** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Lucide React** - Icon library
- **shadcn/ui style** - Accessible component library

### State Management & Data Fetching
- **React Query** (@tanstack/react-query) - Server state management
- **Zustand** - Lightweight state management
- **Axios** - HTTP client

### Development
- **ESLint** - Code linting
- **TypeScript strict mode** - Type checking

## 🚀 Available Scripts

```bash
# Development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Type checking
npm run type-check

# ESLint
npm run lint
```

## 🔌 API Integration

The frontend connects to a FastAPI backend with the following endpoints:

### Health Check
```
GET /api/search/health
```
Returns API status, database health, and model status.

### List Audio Files
```
GET /api/audio
Query Parameters:
  - page: number
  - limit: number
  - label: string
  - filename: string
  - original_filename: string
  - sort_by: string
  - sort_order: 'asc' | 'desc'
  - search: string
```

### Get Audio by ID
```
GET /api/audio/{audio_id}
```

### Search Similar Sounds
```
POST /api/search
Content-Type: multipart/form-data
Field: file (audio file)
Field: top_k (number, default: 5)
```

Returns ranked list of similar bird sounds with metadata.

## 🎯 Usage

### Searching for Bird Sounds

1. **Upload Audio**: Drag and drop or click to upload a WAV, MP3, or OGG file (max 10MB)
2. **Select Results Count**: Choose how many results to return (top_k)
3. **Search**: Click the search button
4. **View Results**: Results show similar bird sounds with:
   - Similarity percentage
   - Bird common and scientific names
   - Taxonomy information
   - Conservation status
   - Audio playback
   - Bird images

### Browsing Dataset

1. Navigate to the **Dataset** page
2. Use search to filter audio files
3. Click on any item to view detailed information
4. Play audio and explore bird metadata

### Dark Mode

Click the theme toggle in the header to switch between dark and light modes. The preference is saved locally.

## 🛡️ Error Handling

- **Error Boundaries**: Catches React errors gracefully
- **API Error Handling**: Centralized error interceptors with proper error messages
- **Toast Notifications**: User-friendly success and error messages
- **Loading States**: Skeleton screens during data fetching
- **Empty States**: Helpful messages when no data is found

## 📱 Responsive Design

The application is fully responsive:
- **Mobile**: Full screen experience (< 640px)
- **Tablet**: 2-column layout (640px - 1024px)
- **Desktop**: 3-column layout (> 1024px)

## ♿ Accessibility

- Semantic HTML structure
- ARIA labels where appropriate
- Keyboard navigation support
- High contrast dark mode
- Focus indicators on interactive elements

## 🎬 Animations

Powered by Framer Motion:
- Smooth page transitions
- Staggered list animations
- Hover effects on interactive elements
- Pulse animations for loading states
- Float animations for hero sections

## 🔒 Security

- TypeScript strict mode for type safety
- CSP-friendly external image handling
- Secure API communication with Axios
- Input validation for file uploads
- Environment variable protection

## 📊 Performance Optimizations

- Image optimization with Next.js Image component
- Code splitting with dynamic imports
- React Query caching and stale-time management
- CSS-in-JS optimizations with TailwindCSS
- Lazy loading for components

## 🚀 Production Build

```bash
# Create optimized production build
npm run build

# Start production server
npm start
```

The application is ready for deployment to Vercel, Netlify, or any Node.js hosting platform.

## 📝 Environment Configuration

### Development
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### Production
```env
NEXT_PUBLIC_API_URL=https://api.bird-sound-cbir.com
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see LICENSE file for details.

## 🐛 Bug Reports

Found a bug? Please create an issue on GitHub with:
- Description of the bug
- Steps to reproduce
- Expected behavior
- Actual behavior
- Screenshots/videos if applicable
- Environment details (browser, OS, etc.)

## 💬 Support

For support, please:
- Check existing documentation
- Search GitHub issues
- Create a new issue if your problem isn't covered

## 🎓 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [TailwindCSS Documentation](https://tailwindcss.com)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Framer Motion Docs](https://www.framer.com/motion)
- [React Query Documentation](https://tanstack.com/query)

---

**Happy coding! 🚀**
