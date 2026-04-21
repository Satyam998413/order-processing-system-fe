# Order Processing System - Frontend

A modern React + Redux frontend for uploading and managing large order datasets using Vite, Tailwind CSS, and Flowbite UI.

## 🚀 Features

- **File upload** - Upload CSV and Excel files
- **Authentication** - JWT-based login system
- **Real-time feedback** - See upload results and statistics
- **Responsive design** - Works on desktop, tablet, and mobile
- **Dark mode support** - Tailwind dark mode integration
- **Redux state management** - Centralized state with Redux Toolkit
- **Axios API client** - Automatic token injection and error handling

## 📋 Prerequisites

- Node.js 14+
- npm or yarn
- Backend API running on http://localhost:5000

## 🔧 Setup Instructions

### 1. Install Dependencies

```bash
cd order-processing-system-fe
npm install
```

### 2. Configure Environment

The `.env` file is already configured:

```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Start Development Server

```bash
npm run dev
```

The application will be available at: **http://localhost:3000**

## 🎨 Pages

### Login Page
- Email/password authentication
- Demo credentials display
- JWT token management
- Redirect to dashboard on success

### Dashboard
- File upload component
- Upload results display
- Quick statistics
- Usage instructions

## 🔐 Demo Credentials

- **Username:** `admin` | **Password:** `admin123`
- **Username:** `user` | **Password:** `user123`

## 📁 Project Structure

```
src/
├── App.jsx                # Main app component with routing
├── main.jsx               # React entry point
├── components/
│   ├── Header.jsx         # Navigation header
│   ├── Layout.jsx         # Layout wrapper
│   └── FileUpload.jsx     # File upload component
├── pages/
│   ├── LoginPage.jsx      # Login page
│   └── DashboardPage.jsx  # Dashboard page
├── routes/
│   └── ProtectedRoute.jsx # Protected route wrapper
├── services/
│   ├── apiClient.js       # Axios API client
│   └── authService.js     # API service methods
├── store/
│   ├── authSlice.js       # Auth Redux slice
│   ├── ordersSlice.js     # Orders Redux slice
│   └── index.js           # Redux store configuration
└── styles/
    └── global.css         # Global Tailwind styles
```

## 📤 File Upload

### Supported Formats

- **CSV** - Comma-separated values
- **Excel** - .xlsx and .xls files

### File Requirements

```csv
customer_id,order_date,order_amount,status
CUST001,2024-01-15T10:30:00Z,150.50,pending
```

## 📄 License

MIT

## 👨‍💻 Author

**Satyam Baranwal**
