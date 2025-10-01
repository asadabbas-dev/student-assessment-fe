# Assessment Platform Frontend

A modern Next.js frontend application for the Professional Assessment Platform. This application provides a clean, professional interface for users to complete assessments and view their personalized reports.

## Features

- **Professional Assessment Form** - Clean, user-friendly form with 3 assessment questions
- **Real-time Backend Status** - Visual indicator showing backend connection status
- **Loading States** - Professional loading animations with step-by-step progress
- **Results Display** - Beautiful results page with personalized reports
- **Dashboard Integration** - Navigation to comprehensive statistics dashboard
- **Responsive Design** - Works seamlessly on desktop and mobile devices
- **Professional Icons** - Uses Lucide React icons for a clean, modern look

## Technology Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Custom CSS with professional design
- **Icons**: Lucide React
- **HTTP Client**: Axios
- **State Management**: React Hooks

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Backend server running on port 8001

### Installation

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the development server**

   ```bash
   npm run dev
   ```

3. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
frontend/
├── app/
│   ├── dashboard/
│   │   └── page.tsx          # Dashboard statistics page
│   ├── globals.css           # Global styles
│   ├── layout.tsx            # Root layout component
│   └── page.tsx              # Main assessment form page
├── .gitignore               # Git ignore rules
├── next.config.js           # Next.js configuration
├── package.json             # Dependencies and scripts
├── README.md               # This file
└── tsconfig.json           # TypeScript configuration
```

## API Integration

The frontend communicates with the backend API running on `http://localhost:8001`:

### Endpoints Used

- `GET /health` - Backend health check
- `POST /submit-assessment` - Submit assessment form
- `GET /dashboard/stats` - Get dashboard statistics
- `GET /dashboard/assessments` - Get recent assessments

### Form Data Format

```typescript
interface FormData {
  name: string;
  email: string;
  question1: string;
  question2: string;
  question3: string;
}
```

## Assessment Questions

1. **What motivates you most in your professional life?**
2. **How do you prefer to approach problem-solving?**
3. **What type of work environment helps you perform best?**

## Design Features

- **Clean White Background** - Professional, minimal design
- **Indigo Accents** - Subtle indigo color scheme for headings and icons
- **Compact Layout** - Minimal padding and spacing for efficiency
- **Professional Icons** - Lucide React icons throughout
- **Responsive Design** - Mobile-first approach
- **Loading States** - Step-by-step progress indicators
- **Error Handling** - User-friendly error messages

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Code Style

- TypeScript for type safety
- Functional components with hooks
- Custom CSS for styling
- Professional icon usage (no emojis)
- Clean, readable code structure

## Backend Integration

This frontend is designed to work with the FastAPI backend. Ensure the backend is running on port 8001 before starting the frontend.

### Environment Requirements

- Backend server must be running on `http://localhost:8001`
- CORS must be configured to allow frontend requests
- All API endpoints must be available and responding

## Troubleshooting

### Common Issues

1. **Backend Connection Failed**

   - Ensure backend server is running on port 8001
   - Check CORS configuration in backend
   - Verify network connectivity

2. **Form Submission Errors**

   - Check browser console for error details
   - Verify all form fields are filled
   - Ensure backend is accepting the correct payload format

3. **Build Errors**
   - Clear `.next` folder and rebuild
   - Check for TypeScript errors
   - Verify all dependencies are installed

## Contributing

1. Follow the existing code style
2. Use TypeScript for all new code
3. Test thoroughly before submitting
4. Update documentation as needed

## License

MIT License - see LICENSE file for details
