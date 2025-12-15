import React from 'react';
import { Registration } from '../../types';

interface RegistrationRowProps {
  registration: Registration;
  onAction: (regId: number, action: 'approve' | 'reject' | 'confirm-payment') => void;
  onCheckin: (userId: number) => void;
}

export default function RegistrationRow({ registration, onAction, onCheckin }: RegistrationRowProps) {
  const reg = registration;

  const getStatusBadge = (status: string) => {
    const styles: any = {
      aprovada: 'bg-green-100 text-green-800',
      aguardando_pagamento: 'bg-orange-100 text-orange-800',
      recusada: 'bg-red-100 text-red-800',
      pendente: 'bg-yellow-100 text-yellow-800'
    };
    
    return (
      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${styles[status] || 'bg-gray-100'}`}>
        {status.replace('_', ' ')}
      </span>
    );
  };

  return (
    <tr>
      {/* Coluna: Participante */}
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="flex items-center">
          <img 
            className="h-10 w-10 rounded-full object-cover" 
            src={reg.user?.foto_url || "https://via.placeholder.com/40"} 
            alt="" 
            onError={(e) => e.currentTarget.src = "https://via.placeholder.com/40"}
          />
          <div className="ml-4">
            <div className="text-sm font-medium text-gray-900">{reg.user?.nome || `User #${reg.user_id}`}</div>
            <div className="text-sm text-gray-500">{reg.user?.email}</div>
          </div>
        </div>
      </td>

      {/* Coluna: Status */}
      <td className="px-6 py-4 whitespace-nowrap">
        {getStatusBadge(reg.status)}
      </td>

      {/* Coluna: Check-ins */}
      <td className="px-6 py-4 whitespace-nowrap text-center">
        {reg.status === 'aprovada' ? (
          <div>
            <span className="text-lg font-bold text-gray-700">
              {reg.checkins ? reg.checkins.length : 0}
            </span>
            {reg.checkins && reg.checkins.length > 0 && (
              <p className="text-xs text-gray-400">
                Último: {new Date(reg.checkins[0].timestamp).toLocaleTimeString().slice(0, 5)}
              </p>
            )}
          </div>
        ) : (
          <span className="text-gray-300">-</span>
        )}
      </td>

      {/* Coluna: Ações */}
      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
        
        {/* Botão Check-in */}
        {reg.status === 'aprovada' && (
          <button
            onClick={() => onCheckin(reg.user_id)}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1 rounded text-xs font-bold transition"
          >
            📍 Realizar Check-in
          </button>
        )}

        {/* Botões de Aprovação */}
        {reg.status === 'pendente' && (
          <>
            <button 
              onClick={() => onAction(reg.id, 'approve')} 
              className="text-green-600 hover:text-green-900 font-bold"
            >
              Aprovar
            </button>
            <button 
              onClick={() => onAction(reg.id, 'reject')} 
              className="text-red-600 hover:text-red-900"
            >
              Recusar
            </button>
          </>
        )}

        {/* Botão de Pagamento */}
        {reg.status === 'aguardando_pagamento' && (
          <button 
            onClick={() => onAction(reg.id, 'confirm-payment')} 
            className="text-blue-600 hover:text-blue-900 font-bold"
          >
            Confirmar Pagamento
          </button>
        )}
      </td>
    </tr>
  );
}
