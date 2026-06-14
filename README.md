# School Management System

A modern, professional school management application built with React, Node.js, and MongoDB. Features role-based access control for Admin, Teachers, and Finance staff with comprehensive modules for student management, attendance tracking, fee management, and more.

## Features

- 🔐 **Role-Based Access Control** - Admin, Teacher, Finance roles
- 📊 **Dashboard** - Key metrics and analytics
- 👨‍🎓 **Student Management** - Add, edit, view students
- 👨‍🏫 **Teacher Management** - Teacher profiles and assignments
- 📚 **Classes Management** - Class creation and management
- ✅ **Attendance Tracking** - Mark and view attendance records
- 💰 **Fee Management** - Student fee tracking and payments
- 🌙 **Dark Mode** - Modern dark theme support
- 📱 **Responsive Design** - Works on all devices
- ⚡ **Modern UI** - Built with Tailwind CSS

## Tech Stack

### Frontend
- React 18+ with TypeScript
- Tailwind CSS for styling
- Axios for API calls
- React Router for navigation
- Vite for build tooling

### Backend
- Node.js with Express
- MongoDB for database
- JWT for authentication
- Bcrypt for password hashing
- TypeScript for type safety

## Project Structure

```
school-management-app/
├── backend/
│   ├── src/
│   │   ├── models/
│   │   │   ├── User.ts
│   │   │   ├── Student.ts
│   │   │   ├── Teacher.ts
│   │   │   ├── Class.ts
│   │   │   ├── Attendance.ts
│   │   │   └── Fee.ts
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── middleware/
│   │   └── server.ts
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── layouts/
│   │   ├── context/
│   │   ├── utils/
│   │   ├── styles/
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── index.html
│   ├── package.json
│   ├── vite.config.ts
│   ├── tsconfig.json
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── .env.example
├── .gitignore
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v16+)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Update .env with your MongoDB connection and JWT secret
npm run dev
```

### Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

The application will be available at `http://localhost:3000`

## Environment Variables

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/school-management
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
```

### Frontend (.env.local)
```
VITE_API_URL=http://localhost:5000/api
```

## Default Credentials

Use these credentials to test different roles:

- **Admin**: admin@school.com / admin123
- **Teacher**: teacher@school.com / teacher123
- **Finance**: finance@school.com / finance123

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (requires token)

### Students
- `GET /api/students` - Get all students
- `GET /api/students/:id` - Get student by ID
- `POST /api/students` - Create new student (Admin only)
- `PUT /api/students/:id` - Update student (Admin only)
- `DELETE /api/students/:id` - Delete student (Admin only)

### Teachers
- `GET /api/teachers` - Get all teachers
- `GET /api/teachers/:id` - Get teacher by ID
- `POST /api/teachers` - Create new teacher (Admin only)
- `PUT /api/teachers/:id` - Update teacher (Admin only)
- `DELETE /api/teachers/:id` - Delete teacher (Admin only)

### Classes
- `GET /api/classes` - Get all classes
- `GET /api/classes/:id` - Get class by ID
- `POST /api/classes` - Create new class (Admin only)
- `PUT /api/classes/:id` - Update class (Admin only)
- `DELETE /api/classes/:id` - Delete class (Admin only)

### Attendance
- `GET /api/attendance` - Get all attendance records
- `GET /api/attendance/student/:studentId` - Get student attendance
- `GET /api/attendance/class/:classId` - Get class attendance
- `POST /api/attendance` - Mark attendance (Teacher/Admin)
- `PUT /api/attendance/:id` - Update attendance (Teacher/Admin)

### Fees
- `GET /api/fees` - Get all fees
- `GET /api/fees/student/:studentId` - Get student fees
- `GET /api/fees/report/summary` - Get fee report (Finance/Admin)
- `POST /api/fees` - Create new fee (Finance/Admin)
- `PUT /api/fees/:id` - Update fee status (Finance/Admin)

## Features by Role

### Admin
- Full access to all modules
- Create/edit/delete students, teachers, classes
- View all attendance and fees
- Manage user roles

### Teacher
- View student list
- Mark and view attendance
- View assigned classes
- Cannot manage fees or other users

### Finance
- View all students and fees
- Create and update fee records
- View fee reports and summaries
- Track payment status

## Development

### Running Tests
```bash
cd backend
npm test
```

### Building for Production

**Backend:**
```bash
cd backend
npm run build
npm start
```

**Frontend:**
```bash
cd frontend
npm run build
```

## Dark Mode

The application includes a built-in dark mode toggle. Click the moon/sun icon in the sidebar to switch between light and dark themes.

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For issues and questions, please open an issue on GitHub.
