# AutoFlow - Modern SaaS Automation Platform

A complete, modern SaaS web application UI/UX for a MERN-based automation platform. Built with React, TypeScript, Tailwind CSS, and featuring a beautiful white + purple theme with smooth animations and glassmorphism effects.

## 🎨 Design Features

- **Modern 2025 SaaS Design**: Trendy, clean, and professional interface
- **Color Theme**: White background with purple primary (#6A4FFC)
- **Smooth Animations**: Micro-animations using Motion (Framer Motion)
- **Glassmorphism**: Subtle glassmorphism accents throughout
- **Rounded Corners**: 12-20px border radius for modern feel
- **Soft Shadows**: Professional shadow system
- **Responsive**: Works on desktop, tablet, and mobile

## 📱 Pages Included

### 1. Authentication
- **Login Page**: Two-column layout with animated background elements and purple gradient button
- **Register Page**: Multi-step onboarding (Info → Verify Email → Workspace setup)

### 2. Dashboard (Main Page)
- Real-time analytics and stats
- Multiple chart types (Line, Pie, Bar charts)
- Recent activity table
- Quick action cards
- Stats cards showing:
  - Total Workflows
  - Successful Runs
  - Failed Runs
  - Average Execution Time

### 3. Workflows Page
- Grid/List view toggle
- Workflow cards with:
  - Status indicators (Active/Paused)
  - Connected channels icons
  - Run counts
  - Last execution time
- Search and filter functionality
- Empty state design

### 4. Workflow Details Page
- Full analytics for individual workflows
- Execution timeline chart
- Task breakdown chart
- Expandable execution logs with:
  - Input/Output display
  - Error messages
  - Duration tracking
- Run test functionality

### 5. API Keys Page
- Manage API keys for:
  - OpenAI
  - WhatsApp Cloud API
  - Email SMTP
- Features:
  - Show/hide key functionality
  - Copy to clipboard
  - Status indicators
  - Security best practices info

### 6. Billing/Subscription Page
- Three pricing tiers (Starter, Pro, Business)
- Current plan display
- Usage meter
- Payment method management
- Billing history with downloadable invoices

### 7. History Page
- Timeline of all workflow executions
- Filters by date, status, workflow name
- Status badges (success/failed)
- Execution statistics
- Download logs functionality

### 8. Settings Page
Tabbed interface with:
- **Profile**: Avatar upload, basic info, bio
- **Security**: Password change, 2FA, active sessions
- **Notifications**: Email and push notification preferences
- **Preferences**: Dark mode, language, timezone, danger zone

## 🎯 Components

### Reusable Components
- `StatCard`: Animated statistics cards
- `WorkflowCard`: Workflow display cards
- `Sidebar`: Navigation sidebar with active state
- `Navbar`: Top navigation with search, notifications, theme toggle
- `Layout`: Main layout wrapper

### UI Components (ShadCN)
All standard ShadCN components are integrated and styled:
- Buttons, Inputs, Labels
- Dialogs, Dropdowns, Popovers
- Badges, Avatar, Progress bars
- Tabs, Switch, Select
- And more...

## 🚀 Quick Actions

Dashboard includes quick action buttons for:
- Create New Workflow
- Add API Key
- Test Automation

## 📊 Charts & Visualizations

Using Recharts library for:
- Line charts (execution trends)
- Bar charts (task breakdown)
- Donut/Pie charts (success rate)
- Responsive and animated

## ✨ Micro-Animations

- Card hover effects with lift and shadow
- Button press ripples
- Smooth page transitions
- Loading states
- Tab transitions
- Floating background shapes
- Rotating elements

## 🎨 Empty States

Beautiful empty state designs for:
- No workflows
- No history
- No API keys
- No search results

## 🔔 Toast Notifications

Integrated toast notifications for:
- Success messages
- Error alerts
- Copy confirmations
- Save confirmations

## 🎭 Icons

Using Lucide React for:
- Outline style icons
- Consistent sizing
- Professional appearance

## 🔐 Security Features

- Password visibility toggle
- API key masking
- Session management
- 2FA support (UI)
- Security best practices section

## 🌈 Color System

- **Primary Purple**: #6A4FFC
- **Success Green**: #10B981
- **Error Red**: #EF4444
- **Warning Orange**: #F59E0B
- **Info Blue**: #3B82F6

## 📱 Responsive Design

All pages are fully responsive:
- Desktop: Full layout with sidebar
- Tablet: Adjusted grid layouts
- Mobile: Stacked layouts, hamburger menu ready

## 🎯 Navigation

React Router with data mode pattern:
- Clean URL structure
- Nested routes
- Protected route ready
- Not found page support

## 🚀 Getting Started

The application is ready to run. Navigate to:
- `/login` - Login page
- `/register` - Registration page
- `/` - Dashboard (main application)

All other routes are accessible via the sidebar navigation.

## 🎨 Customization

The theme uses CSS custom properties and can be easily customized:
- Colors in `/styles/globals.css`
- Border radius values
- Shadow system
- Typography

## 📦 Tech Stack

- **React** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS v4** - Styling
- **Motion (Framer Motion)** - Animations
- **React Router** - Navigation
- **Recharts** - Data visualization
- **Lucide React** - Icons
- **ShadCN UI** - Component library
- **Sonner** - Toast notifications

## 🎯 Mock Data

All pages use realistic mock data for demonstration purposes. This can be easily replaced with real API calls.

## ✅ Production Ready

- Clean code structure
- Reusable components
- Type safety
- Responsive design
- Accessible UI
- Performance optimized
- Ready for backend integration
