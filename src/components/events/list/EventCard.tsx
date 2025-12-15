import React from 'react';
import { Link } from 'react-router-dom';
import { Event } from '../../../types';

interface EventCardProps {
  event: Event;
}

export default function EventCard({ event }: EventCardProps) {
  return (
    <div className="border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition bg-white flex flex-col h-full">
      {event.banner_url ? (
        <img 
          src={event.banner_url} 
          alt={event.titulo} 
          className="w-full h-48 object-cover" 
          onError={(e) => e.currentTarget.src = "https://via.placeholder.com/400x200?text=Sem+Imagem"}
        />
      ) : (
        <div className="w-full h-48 bg-gray-200 flex items-center justify-center text-gray-500">
          Sem Imagem
        </div>
      )}
      
      <div className="p-4 flex-1 flex flex-col">
        <h2 className="text-xl font-bold mb-2 text-gray-800 line-clamp-2">{event.titulo}</h2>
        
        <p className="text-sm text-gray-500 mb-2 flex items-center gap-1">
          📅 {new Date(event.data_inicio).toLocaleDateString()} • 📍 {event.local}
        </p>
        
        <p className="text-gray-600 text-sm line-clamp-3 mb-4 flex-1">
          {event.descricao}
        </p>
        
        <div className="flex justify-between items-center mt-auto pt-4 border-t border-gray-100">
          <span className={`font-bold ${event.tipo === 'gratuito' ? 'text-green-600' : 'text-blue-600'}`}>
            {event.tipo === 'gratuito' ? 'Gratuito' : `R$ ${event.preco.toFixed(2)}`}
          </span>
          
          <Link 
            to={`/event/${event.id}`} 
            className="bg-indigo-600 text-white px-4 py-2 rounded text-sm font-medium hover:bg-indigo-700 transition"
          >
            Ver Detalhes
          </Link>
        </div>
      </div>
    </div>
  );
}
