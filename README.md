# Workify - Service Marketplace

Workify is a full-stack web application designed to connect customers with skilled local professionals. Customers can search for workers, view detailed profiles, and book services instantly. Workers can manage their personalized profiles, set rates, and intelligently manage incoming job requests. 

An administrative dashboard is also included for managing users, approving workers, and moderating activity.

## 🌟 Features & Workflows

### 1. Registration & Authentication
- Secure JWT-based role authentication system.
- Users can register as either a **CUSTOMER** or a **WORKER**.
- Global state management using React Context API with Role-based frontend routing.

### 2. Worker Profiles
- Workers can set up rich profiles, advertising specific services and setting `Hourly` or `Fixed` rates.
- Publicly visible to all customers searching for specific services with location and skill filtering.
- Displays aggregated ratings and user reviews.

### 3. Booking & Reviews Engine
- Customers can send booking requests with dynamic messaging to workers.
- Workers can review their pipeline of requests and **Accept**, **Reject**, or **Complete** them.
- Real-time status badges (PENDING, ACCEPTED, REJECTED, COMPLETED).
- Once a job is completed, customers can leave a 1-5 star review.

### 4. Global Administration Module
- Admins can manage all users and Block/Unblock bad actors.
- Approve new worker profiles to ensure marketplace quality control.
- Moderate the marketplace by auditing transactions or deleting problematic reviews.

---

## 🛠️ Tech Stack

**Frontend (Client):**
- **React** via **Vite**
- **React Router v6** for responsive, client-side routing
- **Axios** with Request Interceptors for automatic JWT header injection
- **Vanilla CSS** powering a scalable, custom modern design system

**Backend (API):**
- **Node.js** & **Express.js** REST Architecture
- **PostgreSQL** Relational Database
- **Prisma ORM** for type-safe database queries
- **JWT (JSON Web Tokens)** & **bcryptjs** for encryption

---

## 🚀 Setup Instructions

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/en/) and a running instance of [PostgreSQL](https://www.postgresql.org/) installed.

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/workify.git
cd workify
```

### 2. Backend Setup
```bash
# In the root directory, install dependencies
npm install

# Configure Environment Variables
# Create a .env file in the root directory and add:
DATABASE_URL="postgresql://user:password@localhost:5432/workify"
JWT_SECRET="your_super_secret_key"
PORT=3000

# Run Database Migrations to generate tables
npx prisma migrate dev

# Start the Backend Server (runs on Port 3000)
npm run dev
```

### 3. Frontend Setup
```bash
# Open a new terminal instance and navigate to the frontend folder
cd frontend

# Install dependencies
npm install

# Start the Vite Development Server
npm run dev
```
The client application will automatically be accessible at `http://localhost:5173`. Make sure the backend remains running at `http://localhost:3000` to properly process API routes.

---

## 🤝 Team Contributions
- **Team Member 1** - [Placeholder for Name / Role]
- **Team Member 2** - [Placeholder for Name / Role]
- **Team Member 3** - [Placeholder for Name / Role]