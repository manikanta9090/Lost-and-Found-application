# Lost & Found Application

A full-stack web application for posting and finding lost items in a college environment. Built with Express.js backend and Next.js frontend.

## Features

- **User Authentication**: Register, login, and logout functionality
- **Post Items**: Create posts for lost or found items
- **Browse Items**: View all items with filtering capabilities
- **Responsive Design**: Mobile-friendly interface
- **Real-time Updates**: Dynamic content loading

## Tech Stack

### Backend
- **Express.js**: Web framework
- **MongoDB**: Database with Mongoose ODM
- **JWT**: Authentication tokens
- **bcryptjs**: Password hashing
- **CORS**: Cross-origin resource sharing

### Frontend
- **Next.js**: React framework with pages router
- **CSS Modules**: Scoped styling
- **Local Storage**: Client-side token storage

## Project Structure

```
lost-found-app/
│
├── backend/         # Express.js Backend
│   ├── src/
│   │   ├── config/db.js
│   │   ├── models/User.js
│   │   ├── models/Item.js
│   │   ├── routes/authRoutes.js
│   │   ├── routes/itemRoutes.js
│   │   ├── middleware/authMiddleware.js
│   │   └── server.js
│   ├── .env
│   ├── package.json
│
├── frontend/        # Next.js Frontend
│   ├── pages/
│   │   ├── index.js
│   │   ├── login.js
│   │   ├── register.js
│   │   └── post.js
│   ├── components/Navbar.js
│   ├── styles/
│   │   ├── globals.css
│   │   ├── Home.module.css
│   │   ├── Auth.module.css
│   │   ├── Navbar.module.css
│   │   └── Post.module.css
│   ├── package.json
│   └── next.config.js
│
└── README.md
```

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (running locally or cloud instance)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd lost-found-app
   ```

2. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Set up environment variables**
   
   Create a `.env` file in the backend directory:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/mydatabase
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   NODE_ENV=development
   ```

5. **Start the development servers**

   **Backend (Terminal 1):**
   ```bash
   cd backend
   npm run dev
   ```

   **Frontend (Terminal 2):**
   ```bash
   cd frontend
   npm run dev
   ```

6. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get user profile (protected)

### Items
- `GET /api/items` - Get all items (with optional filters)
- `GET /api/items/:id` - Get single item
- `POST /api/items` - Create new item (protected)
- `PUT /api/items/:id` - Update item (protected)
- `DELETE /api/items/:id` - Delete item (protected)

## Usage

1. **Register/Login**: Create an account or login to access all features
2. **Browse Items**: View all lost and found items on the home page
3. **Filter Items**: Use the filter section to search by type, item type, or date range
4. **Post Items**: Click "Post Item" to create a new lost or found item post
5. **Manage Posts**: Users can edit or delete their own posts

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the ISC License.
