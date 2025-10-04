# Admin Panel - Booking App

A React-based administration panel for managing the booking application.

## Features

- **Authentication**: Secure login system
- **Dashboard**: Overview of all data with statistics
- **Services Management**: Add, edit, and remove services
- **Users Management**: Manage barbers and staff users
- **Orders Management**: View and manage booking orders
- **Customers Management**: Manage customer information

## Project Structure

```
admin/
├── src/
│   ├── components/
│   │   ├── Login.jsx           # Authentication page
│   │   ├── Dashboard.jsx       # Main dashboard container
│   │   ├── MainPage.jsx        # Dashboard overview
│   │   ├── Sidebar.jsx         # Navigation sidebar
│   │   ├── ServicesPage.jsx    # Services management
│   │   ├── UsersPage.jsx       # Users management
│   │   ├── OrdersPage.jsx      # Orders management
│   │   ├── CustomersPage.jsx   # Customers management
│   │   ├── Modal.jsx           # Reusable modal component
│   │   └── ProtectedRoute.jsx  # Route protection
│   ├── helpers/
│   │   ├── auth.js             # Authentication utilities
│   │   ├── api.js              # API communication helpers
│   │   └── utils.js            # General utility functions
│   ├── App.jsx                 # Main application component
│   ├── main.jsx               # Application entry point
│   └── index.css              # Global styles
├── package.json
├── vite.config.js
└── index.html
```

## Installation

1. Navigate to the admin directory:
   ```bash
   cd admin
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

The admin panel will be available at `http://localhost:3001`

## Login Credentials

For development/demo purposes:
- **Username**: admin
- **Password**: admin123

## API Integration

The admin panel connects to the booking API running on `http://localhost:3000`. Make sure the API server is running before using the admin panel.

## Features Overview

### Protected Routes
All admin pages are protected and require authentication. Users are redirected to login if not authenticated.

### Services Management
- View all available services
- Add new services with name, price, duration, and description
- Edit existing services
- Remove services (with confirmation)

### Users Management
- Manage barbers and staff users
- Add new users with email, name, phone, and password
- Edit user information
- Remove users (with confirmation)

### Orders Management
- View all booking orders
- See customer information, barber, services, date/time, and total price
- Remove orders (with confirmation)

### Customers Management
- View all customers
- Add new customers
- Edit customer information
- Remove customers (with confirmation)

## Development

### Adding New Features

1. **Components**: Add new components to `src/components/`
2. **API Functions**: Add API helpers to `src/helpers/api.js`
3. **Utilities**: Add reusable functions to `src/helpers/utils.js`
4. **Routes**: Add new routes in `src/components/Dashboard.jsx`

### Styling

The application uses CSS classes defined in `src/index.css`. The design is responsive and includes:
- Dark sidebar navigation
- Clean table layouts
- Modal dialogs for forms
- Responsive design for mobile devices

## Technologies Used

- React 18
- React Router DOM
- Axios for API calls
- Vite for development and building
- CSS for styling

## Build for Production

```bash
npm run build
```

This will create a `dist` folder with the production-ready files.
