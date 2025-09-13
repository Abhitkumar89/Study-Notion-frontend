# StudyNotion - Online Learning Platform

![StudyNotion Logo](public/favicon.svg)

A comprehensive online learning platform built with React and Node.js, featuring course management, user authentication, payment integration, and instructor dashboards.

## 🚀 Features

### For Students
- **User Authentication** - Secure signup/login with email verification
- **Course Catalog** - Browse and search through available courses
- **Course Enrollment** - Enroll in courses with secure payment processing
- **Progress Tracking** - Track learning progress and completion status
- **Course Reviews** - Rate and review courses
- **Mobile Responsive** - Fully responsive design for all devices

### For Instructors
- **Course Creation** - Create and manage courses with rich content
- **Dashboard Analytics** - View student enrollment and revenue statistics
- **Student Management** - Track enrolled students and their progress
- **Content Management** - Upload videos, documents, and course materials
- **Revenue Tracking** - Monitor earnings and course performance

### For Administrators
- **User Management** - Manage students and instructors
- **Course Approval** - Review and approve course submissions
- **System Analytics** - Platform-wide statistics and insights

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern React with hooks and functional components
- **Redux Toolkit** - State management
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **React Icons** - Icon library
- **Swiper.js** - Touch slider component
- **Chart.js** - Data visualization
- **React Rating Stars** - Star rating component

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - JSON Web Token authentication
- **Cloudinary** - Image and video storage
- **Razorpay** - Payment gateway integration
- **Nodemailer** - Email service

## 📁 Project Structure

```
StudyNotion/
├── public/                 # Static files
│   ├── index.html         # Main HTML file
│   ├── favicon.svg        # App favicon
│   └── robots.txt         # SEO robots file
├── src/                   # Frontend source code
│   ├── components/        # React components
│   │   ├── common/        # Reusable components
│   │   ├── core/          # Core feature components
│   │   └── ContactPage/   # Contact page components
│   ├── pages/             # Page components
│   ├── services/          # API services
│   ├── slices/            # Redux slices
│   ├── utils/             # Utility functions
│   ├── hooks/             # Custom React hooks
│   └── data/              # Static data files
├── server/                # Backend source code
│   ├── controllers/       # Route controllers
│   ├── models/            # Database models
│   ├── routes/            # API routes
│   ├── middlewares/       # Custom middlewares
│   ├── config/            # Configuration files
│   ├── utils/             # Utility functions
│   └── mail/              # Email templates
├── .gitignore             # Git ignore file
├── package.json           # Frontend dependencies
└── README.md              # Project documentation
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/StudyNotion.git
   cd StudyNotion
   ```

2. **Install frontend dependencies**
   ```bash
   npm install
   ```

3. **Install backend dependencies**
   ```bash
   cd server
   npm install
   cd ..
   ```

4. **Environment Setup**
   
   **Frontend Environment Variables** (create `.env` in root):
   ```env
   REACT_APP_RAZORPAY_KEY=your_razorpay_key_id
   REACT_APP_BASE_URL=http://localhost:4000
   REACT_APP_APP_NAME=StudyNotion
   REACT_APP_APP_VERSION=1.0.0
   ```

   **Backend Environment Variables** (create `server/.env`):
   ```env
   # Database Configuration
   MONGODB_URL=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/StudyNotion?retryWrites=true&w=majority&appName=Cluster0
   
   # Server Configuration
   PORT=4000
   
   # JWT Secret Key
   JWT_SECRET=your_jwt_secret_key_here
   
   # Cloudinary Configuration
   CLOUD_NAME=your_cloudinary_cloud_name
   API_KEY=your_cloudinary_api_key
   API_SECRET=your_cloudinary_api_secret
   
   # Razorpay Configuration
   RAZORPAY_KEY=your_razorpay_key_id
   RAZORPAY_SECRET=your_razorpay_key_secret
   
   # Email Configuration
   MAIL_HOST=smtp.gmail.com
   MAIL_USER=your_email@gmail.com
   MAIL_PASS=your_app_password
   
   # Frontend URL
   FRONTEND_URL=http://localhost:3000
   ```

5. **Start the development servers**
   ```bash
   # Start both frontend and backend
   npm run dev
   ```

   Or start them separately:
   ```bash
   # Frontend (runs on http://localhost:3000)
   npm start
   
   # Backend (runs on http://localhost:4000)
   cd server
   npm start
   ```

## 🌐 Deployment

### Frontend (Vercel)
1. Push code to GitHub
2. Connect repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically

### Backend (Railway/Heroku)
1. Create account on Railway/Heroku
2. Connect GitHub repository
3. Add environment variables
4. Deploy

### Database (MongoDB Atlas)
1. Create MongoDB Atlas account
2. Create cluster
3. Get connection string
4. Update `MONGODB_URL` in environment variables

## 📱 Features Overview

### Authentication System
- User registration with email verification
- Secure login with JWT tokens
- Password reset functionality
- Role-based access control (Student/Instructor/Admin)

### Course Management
- Course creation with rich content
- Video upload and streaming
- Course categorization
- Search and filtering
- Course reviews and ratings

### Payment Integration
- Secure payment processing with Razorpay
- Course purchase and enrollment
- Payment success/failure handling
- Email notifications

### Dashboard Features
- Student dashboard with enrolled courses
- Instructor dashboard with analytics
- Progress tracking
- Revenue monitoring

## 🎨 UI/UX Features

- **Responsive Design** - Works on all devices
- **Dark Theme** - Modern dark UI
- **Mobile Navigation** - Hamburger menu for mobile
- **Interactive Elements** - Smooth animations and transitions
- **Accessibility** - WCAG compliant design

## 🔧 API Endpoints

### Authentication
- `POST /auth/signup` - User registration
- `POST /auth/login` - User login
- `POST /auth/sendotp` - Send OTP for verification
- `POST /auth/verifyotp` - Verify OTP

### Courses
- `GET /course/getAllCourses` - Get all courses
- `GET /course/getCourseDetails` - Get course details
- `POST /course/createCourse` - Create new course
- `POST /course/editCourse` - Edit course

### Payments
- `POST /payment/capturePayment` - Process payment
- `POST /payment/verifyPayment` - Verify payment

### Profile
- `GET /profile/getUserDetails` - Get user details
- `PUT /profile/updateProfile` - Update profile
- `POST /profile/updateDisplayPicture` - Update profile picture

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Authors

- **Abhit Kumar** - *Initial work* - [Abhitkumar89](https://github.com/Abhitkumar89)

## 🙏 Acknowledgments

- React team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- MongoDB for the database solution
- Razorpay for payment integration
- Cloudinary for media storage

## 📞 Support

If you have any questions or need help, please:
- Open an issue on GitHub
- Contact us at support@studynotion.com

## 🔮 Future Enhancements

- [ ] Live streaming for courses
- [ ] Mobile app (React Native)
- [ ] Advanced analytics dashboard
- [ ] Multi-language support
- [ ] AI-powered course recommendations
- [ ] Discussion forums
- [ ] Certificate generation
- [ ] Offline course access

---

**Made with ❤️ by Abhit Kumar**
