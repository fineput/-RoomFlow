import './App.css'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login/Login'
import Register from './pages/Register/Register'
import Dashboard from './pages/Dashboard/Dashboard';
import MyBookings from './components/MyBookings/MyBookings';
import MainLayout from './components/layout/MainLayout';

function App() {
  const isAuthenticated = !!localStorage.getItem('token');

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route
          path='/dashboard'
          element={
            isAuthenticated ? (
              <MainLayout><Dashboard /></MainLayout>
            ) : (
              <Navigate to='/login' />
            )
          }
        />
        <Route
          path="/bookings"
          element={
            isAuthenticated ? (
              <MainLayout><MyBookings /></MainLayout>
            ) : (
              <Navigate to='/login' />
            )
          }
        />

        <Route path="/" element={<Navigate to="/dashboard" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App
