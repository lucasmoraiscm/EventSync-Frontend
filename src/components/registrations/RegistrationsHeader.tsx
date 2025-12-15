import React from 'react';
import { Link } from 'react-router-dom';

export default function RegistrationsHeader() {
  return (
    <div className="flex justify-between items-center mb-6">
      <h1 className="text-2xl font-bold text-gray-800">Gerenciar Inscrições</h1>
      <Link to="/dashboard" className="text-indigo-600 hover:underline">
        Voltar ao Painel
      </Link>
    </div>
  );
}
