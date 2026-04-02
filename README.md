# RoomFlow 🚀

RoomFlow is a modern, full-stack web application designed for efficient room management and booking. It allows users to create virtual rooms, invite collaborators with specific roles, and manage shared bookings in real-time.

## 🌟 Features

-   **User Authentication**: Secure Login and Registration using JWT.
-   **Room Management**: Create, update, and delete rooms (exclusive to Admins).
-   **Collaboration System**: Invite users by email to join specific rooms as either "Admin" or "User".
-   **Booking System**: Shared booking calendar where all members of a room can see each other's reservations.
-   **Role-Based Access Control (RBAC)**: Specific permissions for Admins (edit/delete room, manage members) and Users.
-   **Responsive UI**: Adaptive design built with React and Tailwind CSS.

## 🛠 Tech Stack

### Frontend
-   **React.js** (Vite)
-   **Tailwind CSS** for styling
-   **Lucide React** for iconography
-   **Axios** for API communication
-   **React Router Dom** for navigation

### Backend
-   **Node.js & Express.js**
-   **TypeScript** for type safety
-   **Sequelize (ORM)** with PostgreSQL/MySQL
-   **JSON Web Tokens (JWT)** for secure sessions

### DevOps & Tools
-   **Docker** for containerization
-   **Git** for version control

## 🚀 Getting Started

### Prerequisites
-   Node.js (v16+)
-   Docker & Docker Compose (optional, for database)

### Installation

1.  **Clone the repository**:
    ```bash
    git clone [https://github.com/your-username/roomflow.git](https://github.com/your-username/roomflow.git)
    cd roomflow
    ```

2.  **Setup Backend**:
    ```bash
    cd backend
    npm install
    ```
    Create a `.env` file in the `backend` folder:
    ```env
    PORT=5000
    DB_NAME=roomflow
    DB_USER=your_user
    DB_PASSWORD=your_password
    JWT_SECRET=your_super_secret_key
    ```
    Start the server:
    ```bash
    npm run dev
    ```

3.  **Setup Frontend**:
    ```bash
    cd ../frontend
    npm install
    ```
    Start the development server:
    ```bash
    npm run dev
    ```

## 📋 API Endpoints (Main)

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/users/register` | Register a new account |
| `POST` | `/api/users/login` | Obtain JWT token |
| `GET` | `/api/rooms` | Get all rooms user has access to |
| `POST` | `/api/rooms` | Create a new room (Creator becomes Admin) |
| `DELETE` | `/api/rooms/:id` | Delete a room (Admin only) |
| `POST` | `/api/rooms/:id/invite` | Invite a collaborator by email |
| `GET` | `/api/bookings` | Fetch bookings for all joined rooms |

