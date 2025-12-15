import React from 'react';
import { Event } from '../../../types';

interface EventActionBarProps {
  event: Event;
  onRegister: () => void;
  isDisabled: boolean;
  buttonText: string;
}

export default function EventActionBar({ event, onRegister, isDisabled, buttonText }: EventActionBarProps) {
  return (
    <div className="bg-gray-50 p-6 rounded-xl flex flex-col md:flex-row items-center justify-between gap-6 border border-gray-100">
      <div>
        <div className="mb-2">
            <span className="text-sm text-gray-500 uppercase tracking-wide font-semibold">Organizador</span>
            <p className="text-gray-900 font-medium">{event.organizador?.nome || `ID: ${event.organizador_id}`}</p>
        </div>
        
        <div>
            <span className="text-sm text-gray-500 uppercase tracking-wide font-semibold">Valor</span>
            <p className="font-bold text-3xl text-indigo-600">
            {event.tipo === 'gratuito' ? 'Gratuito' : `R$ ${event.preco.toFixed(2)}`}
            </p>
        </div>

        {event.exige_aprovacao && (
          <p className="text-xs text-orange-600 mt-2 flex items-center gap-1 font-medium">
            ⚠️ Requer aprovação manual
          </p>
        )}
      </div>
      
      <button 
        onClick={onRegister}
        disabled={isDisabled}
        className={`
          font-bold py-4 px-8 rounded-lg shadow-md transition w-full md:w-auto text-lg
          ${isDisabled
            ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
            : 'bg-green-600 hover:bg-green-700 text-white transform hover:-translate-y-0.5'}
        `}
      >
        {buttonText}
      </button>
    </div>
  );
}
