import React from 'react';
import { Link } from 'react-router-dom';
import { User } from '../../types';

interface DashboardHeaderProps {
  user: User;
}

export default function DashboardHeader({ user }: DashboardHeaderProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 mb-8 flex flex-col md:flex-row items-center gap-8">
      <img
        src={user.foto_url || "https://via.placeholder.com/150"}
        alt={user.nome}
        className="w-24 h-24 rounded-full object-cover border-4 border-indigo-50 shadow-md"
      />
      <div className="text-center md:text-left">
        <h1 className="text-3xl font-bold text-gray-800">{user.nome}</h1>
        <p className="text-gray-500">{user.email} • {user.cidade}</p>
        <div className="mt-3">
          <span className={`inline-block px-4 py-1 rounded-full text-sm font-semibold uppercase tracking-wide
               ${user.role === 'organizador' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>
            {user.role}
          </span>
        </div>
      </div>
      <div className="md:ml-auto">
        <Link
          to="/profile/edit"
          className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg font-medium transition border border-gray-200"
        >
          ✏️ Editar Perfil
        </Link>
      </div>
    </div>
  );
}
