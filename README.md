# VaultLine Secure Logistics

A premium secure logistics platform built with React, TypeScript, Tailwind CSS, and shadcn/ui components. Features military-grade security theming, encrypted tracking, cryptocurrency payment interfaces, and responsive design.

## 🚀 Tech Stack

- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling with custom design system
- **shadcn/ui** components
- **React Router** for navigation
- **Supabase** integration ready
- **Lucide React** icons

## 🎨 Design System

VaultLine uses a premium security-focused design system:

- **Deep Navy** (#0B1D3A) - Primary brand color
- **Steel Gray** (#3B3F47) - Secondary neutral
- **Emerald** (#2F6F4E) - Accent and success states
- **Platinum** (#D4D8DD) - Light backgrounds
- **Amber** (#C9A227) - Warnings and highlights
- **Signal Red** (#B22222) - Alerts and errors

Typography uses **Inter** font with bold uppercase headings and clean, professional layouts.

## 📦 Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn package manager

### Local Development

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd vaultline-secure-logistics
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   Navigate to `http://localhost:8080`

## 🌐 Deployment

### Deploy to Vercel

1. **Connect to Vercel:**
   - Import your GitHub repository to Vercel
   - Or use Vercel CLI: `vercel`

2. **Environment Variables:**
   Set these in your Vercel dashboard:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

3. **Deploy:**
   ```bash
   npm run build
   vercel --prod
   ```

### Other Hosting Platforms

The app builds to static files and can be deployed to any static hosting service:

```bash
npm run build
```

Deploy the `dist/` folder to your hosting platform.

## 🗄️ Database Setup (Supabase)

### Connect to Supabase

1. **Create Supabase Project:**
   - Visit [supabase.com](https://supabase.com)
   - Create a new project
   - Note your project URL and anon key

2. **Set Environment Variables:**
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```

3. **Run Database Schema:**
   - Open Supabase SQL editor
   - Run the contents of `sql/supabase_schema.sql`

### Database Tables

The schema includes:
- `customers` - Contact form submissions
- `shipments` - Tracking data
- `tracking_events` - Timeline events
- `payments` - Cryptocurrency payments
- `security_logs` - Audit trail

## 🔧 Development

### Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # shadcn/ui components
│   ├── Navbar.tsx      # Navigation component
│   ├── Footer.tsx      # Footer component
│   ├── TrackingForm.tsx # Tracking input form
│   ├── Timeline.tsx    # Shipment timeline
│   ├── QRGrid.tsx      # Crypto payment QR codes
│   └── SecurityPromise.tsx # Security features
├── pages/              # Route pages
│   ├── Home.tsx        # Homepage
│   ├── Track.tsx       # Tracking page
│   ├── Pay.tsx         # Payment page
│   ├── Services.tsx    # Services & About
│   └── Contact.tsx     # Contact form
├── lib/                # Utilities
│   ├── supabase.ts     # Supabase client
│   └── utils.ts        # Helper functions
├── assets/             # Images and media
└── index.css           # Design system styles
```

### Key Features

- **Multi-page routing** with React Router
- **Responsive design** mobile-first approach
- **Dark/light mode** support via CSS variables
- **Premium animations** hover effects and transitions
- **SEO optimized** with proper meta tags
- **TypeScript** full type safety

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

## 🔒 Security Features

- Military-grade theming and messaging
- Encrypted tracking number validation
- Secure form handling
- Cryptocurrency payment interfaces
- Security audit logging (when Supabase connected)

## 🎯 Demo Features

### Tracking Demo
Use tracking number `VL-DEMO-DEMO-DEMO` to see the timeline functionality.

### Payment Demo
QR codes and wallet addresses are demo data - replace with real addresses for production.

## 📄 Dependencies

### Required Dependencies
All dependencies are listed in `package.json`. Key packages:

- `react` & `react-dom` - Core React
- `react-router-dom` - Routing
- `@tanstack/react-query` - Data fetching
- `@supabase/supabase-js` - Database client
- `tailwindcss` - Styling
- `lucide-react` - Icons
- Various `@radix-ui` packages for components

### Installation Issues
If you encounter dependency issues:

1. Clear cache: `npm cache clean --force`
2. Delete `node_modules` and `package-lock.json`
3. Run `npm install` again

## 🚀 Production Checklist

Before deploying to production:

- [ ] Replace demo tracking data with real Supabase integration
- [ ] Update cryptocurrency wallet addresses
- [ ] Configure real contact forms
- [ ] Set up proper SSL certificates
- [ ] Add analytics tracking
- [ ] Configure error monitoring
- [ ] Test all forms and functionality
- [ ] Verify mobile responsiveness

## 📞 Support

For technical support or questions:
- Check GitHub issues
- Review Supabase documentation
- Contact development team

---

Built with ❤️ for secure logistics operations.