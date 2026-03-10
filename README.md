# AI Meeting Scheduler

A modern, Calendly-style meeting scheduling application built with Next.js 14 and AI-assisted development tools. This project demonstrates a complete booking flow with calendar selection, time slot management, form validation, and email notifications.

## 🚀 Project Overview

AI Meeting Scheduler is a full-stack web application that allows users to book meetings through an intuitive interface. The project showcases modern web development practices and was built entirely using AI-assisted development tools, with all development prompts documented for transparency and learning purposes.

## ✨ Features

- **Interactive Calendar**: March 2026 calendar with intelligent date selection
- **Smart Restrictions**: Automatically disabled past dates and weekends
- **Flexible Time Slots**: 15-minute interval scheduling from 9 AM to 5 PM
- **Timezone Support**: Seamless conversion between UTC+05 to UTC+07 timezones
- **Form Validation**: Comprehensive validation using React Hook Form
- **Celebration Animation**: Confetti animation on successful booking
- **Email Notifications**: Professional HTML email confirmations via Nodemailer
- **Meeting Links**: Google Meet placeholder integration
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Accessibility**: WCAG compliant with keyboard navigation and screen reader support

## 🛠 Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **React Hook Form** - Form validation and management
- **Canvas Confetti** - Celebration animations

### Backend
- **Node.js API Routes** - Serverless API endpoints
- **Nodemailer** - Email delivery service
- **In-memory Storage** - Temporary data persistence (demo)

### Development Tools
- **ESLint** - Code linting
- **TypeScript Compiler** - Type checking
- **AI Coding Assistant** - Development acceleration

## 📁 Project Structure

```
meeting-schedule/
├── app/                          # Next.js App Router
│   ├── api/                      # API Routes
│   │   ├── book/                 # Booking creation endpoint
│   │   └── bookings/             # Booking retrieval endpoints
│   ├── booking/                  # Booking form page
│   ├── confirmation/             # Success confirmation page
│   ├── select-time/              # Time slot selection page
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout component
│   └── page.tsx                  # Home page with calendar
├── components/                   # Reusable React components
│   ├── ui/                       # Base UI components
│   │   ├── Button.tsx            # Custom button component
│   │   └── Card.tsx              # Card layout component
│   ├── BookingForm.tsx           # Booking form with validation
│   ├── Calendar.tsx              # Interactive calendar component
│   ├── TimeSlots.tsx             # Time slot selection grid
│   └── TimezoneSelector.tsx      # Timezone dropdown
├── lib/                          # Utility functions and types
│   ├── bookingStore.ts           # In-memory data storage
│   ├── email.ts                  # Email notification service
│   ├── generateSlots.ts          # Time slot generation logic
│   ├── timezones.ts              # Timezone conversion utilities
│   ├── types.ts                  # TypeScript type definitions
│   └── utils.ts                  # Common utility functions
├── PROMPT_LOG.md                 # AI development prompt history
└── README.md                     # Project documentation
```

## 🚀 Installation Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd meeting-schedule
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📋 How the Booking Flow Works

The application follows a intuitive 4-step booking process:

1. **📅 Calendar Selection**
   - Users view the March 2026 calendar
   - Past dates and weekends are automatically disabled
   - Available dates are highlighted and clickable

2. **⏰ Time Slot Selection**
   - 15-minute intervals displayed in a responsive grid
   - Timezone selector with automatic time conversion
   - Real-time availability checking

3. **📝 Booking Form**
   - Personal information collection (name, email)
   - Real-time form validation with React Hook Form
   - Error handling and loading states

4. **🎉 Confirmation Page**
   - Confetti animation celebration
   - Complete booking summary display
   - Automatic email notification sending

5. **📧 Email Notification**
   - Professional HTML email template
   - Meeting details and Google Meet link
   - Sent asynchronously via Nodemailer

## 🤖 AI-Assisted Development

This project was built entirely using AI-assisted development tools, demonstrating the power of modern AI coding assistants. The complete development process is documented in `PROMPT_LOG.md`, including:

- Initial project setup and architecture decisions
- Component development and styling
- API endpoint creation
- Bug fixes and optimizations
- Production-quality improvements

This transparency allows developers to understand the AI-assisted development workflow and learn from the iterative improvement process.

## 🔮 Future Improvements

The following enhancements would make this a production-ready application:

### Core Features
- **Google Calendar Integration** - Sync with users' existing calendars
- **Real Meeting Links** - Generate actual Google Meet/Zoom links via APIs
- **Persistent Database** - Replace in-memory storage with PostgreSQL/MongoDB
- **User Authentication** - Add login/signup functionality

### Advanced Features
- **Booking Management** - Reschedule and cancel existing meetings
- **Multiple Time Zones** - Expand timezone support globally
- **Recurring Meetings** - Support for weekly/monthly recurring bookings
- **Calendar Invites** - Generate and send .ics calendar files
- **SMS Notifications** - Text message reminders via Twilio
- **Payment Integration** - Stripe integration for paid consultations

### Technical Improvements
- **Rate Limiting** - Prevent API abuse
- **Caching** - Redis for improved performance
- **Monitoring** - Error tracking and analytics
- **Testing** - Unit and integration test coverage
- **Deployment** - Docker containerization and CI/CD pipeline

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

---

**Built with ❤️ using AI-assisted development tools**