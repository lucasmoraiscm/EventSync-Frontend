import React from 'react';
import { Event } from '../../../types';

interface EventHeaderProps {
  event: Event;
}

export default function EventHeader({ event }: EventHeaderProps) {
  return (
    <>
      {event.banner_url && (
        <img 
          src={event.banner_url} 
          alt={event.titulo} 
          className="w-full h-80 object-cover"
          onError={(e) => e.currentTarget.src = "https://via.placeholder.com/800x400?text=Sem+Banner"} 
        />
      )}

      <div className="p-8 flex justify-between items-start">
        <div>
          <h1 className="text-4xl font-bold mb-2 text-gray-800">{event.titulo}</h1>
          
          <p className="text-gray-500 flex items-center gap-3 mt-4 text-lg">
            <span className="flex items-center gap-1">
              📍 {event.local}
            </span>
            <span className="flex items-center gap-1">
              📅 {new Date(event.data_inicio).toLocaleString()}
            </span>
            <span className="flex items-center gap-1">
              {new Date(event.data_fim).toLocaleString()}
            </span>
          </p>
        </div>

        <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm font-medium uppercase whitespace-nowrap">
          {event.status.replace('_', ' ')}
        </span>
      </div>
    </>
  );
}
