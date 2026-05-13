# EduPortal Enterprise - React Frontend

A modern, responsive React frontend for the EduPortal Enterprise student management system. Built with React Router, Tailwind CSS, and Vite.

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── Header.jsx       # Navigation header
│   │   └── Footer.jsx       # Footer component
│   ├── pages/
│   │   ├── Home.jsx         # Home page
│   │   ├── Login.jsx        # Login page
│   │   ├── Register.jsx     # Student registration
│   │   ├── ForgotPassword.jsx # Password reset
│   │   ├── Courses.jsx      # Course catalog
│   │   ├── Contact.jsx      # Contact page
│   │   └── About.jsx        # About page
│   ├── App.jsx              # Main app with routing
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
├── index.html               # HTML template
├── package.json             # Dependencies
├── vite.config.js           # Vite configuration
├── tailwind.config.js       # Tailwind configuration
└── postcss.config.js        # PostCSS configuration
```

## Features

- **7 Pages**: Home, Login, Register, Forgot Password, Courses, Contact, About
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Modern UI**: Material Design 3 inspired components
- **Routing**: React Router v6 for seamless navigation
- **Accessibility**: WCAG 2.1 compliant design system
- **Performance**: Optimized with Vite

## Pages

1. **Home** - Landing page with hero section, features, and course showcase
2. **Login** - Student authentication with password visibility toggle
3. **Register** - Multi-step enrollment form with validation
4. **Forgot Password** - Password recovery flow
5. **Courses** - Course catalog with filtering and pagination
6. **Contact** - Contact form and support information
7. **About** - Institution information and values

## Setup Instructions

### Prerequisites
- Node.js 16+ and npm

### Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will open at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

Output will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## Design System

The application uses a custom design system with:
- **Primary Color**: #002045 (Deep Navy)
- **Secondary Color**: #1960a3 (Academic Blue)
- **Typography**: Inter font family
- **Spacing**: 8px base unit system
- **Border Radius**: Soft, professional corners

## Technologies Used

- **React 18** - UI library
- **React Router 6** - Client-side routing
- **Tailwind CSS 3** - Utility-first CSS framework
- **Vite** - Build tool and dev server
- **PostCSS** - CSS processing

## Component Architecture

### Shared Components
- `Header` - Navigation with links to all pages
- `Footer` - Footer with links and social icons

### Page Components
Each page is self-contained with its own layout and styling, using shared components for consistency.

## Styling

All styling is done with Tailwind CSS utility classes. Custom colors and typography are configured in `tailwind.config.js`.

## Future Enhancements

- Backend API integration
- User authentication state management
- Form validation and submission
- Dark mode toggle
- Internationalization (i18n)
- Progressive Web App (PWA) features

## Notes

- This is Module 1 (Frontend) of the practical exam
- Module 2 will include the backend API
- All pages are currently static with placeholder data
- Forms are not connected to any backend yet
