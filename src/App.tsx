import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import EventList from './pages/EventList';
import EventDetails from './pages/EventDetails';
import CreateEvent from './pages/CreateEvent';
import Dashboard from './pages/Dashboard';
import EditProfile from './pages/EditProfile';
import EditEvent from './pages/EditEvent';
import EventRegistrations from './pages/EventRegistrations';
import PrivateRoute from './components/auth/PrivateRoute';

const Navbar = () => {
  const { user, logout } = useAuth();
  
  return (
    <nav className="bg-slate-900 text-white p-4 shadow-lg sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-xl font-bold tracking-tight text-indigo-400 hover:text-indigo-300">
          EventSync
        </Link>
        <div className="flex items-center gap-4">
          {user ? (
            <>
              <Link to="/dashboard" className="text-sm hover:text-gray-300">Meu Painel</Link>
              <button 
                onClick={logout} 
                className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded text-sm transition"
              >
                Sair
              </button>
            </>
          ) : (
            <div className="space-x-3">
              <Link to="/login" className="hover:text-indigo-300 transition">Entrar</Link>
              <Link to="/register" className="bg-indigo-600 hover:bg-indigo-700 px-3 py-1 rounded text-sm font-medium transition">
                Criar Conta
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
          <Navbar />
          <Routes>
            {/* Rotas Públicas */}
            <Route path="/" element={<EventList />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/event/:id" element={<EventDetails />} />

            {/* Rotas Privadas (Protegidas) */}
            <Route element={<PrivateRoute />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/events/new" element={<CreateEvent />} />
              <Route path="/events/:id/edit" element={<EditEvent />} />
              <Route path="/profile/edit" element={<EditProfile />} />
              <Route path="/events/:id/registrations" element={<EventRegistrations />} />
            </Route>
          </Routes>
        </div>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
