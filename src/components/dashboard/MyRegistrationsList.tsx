import React from 'react';
import { Link } from 'react-router-dom';
import { Registration } from '../../types';

interface MyRegistrationsListProps {
  registrations: Registration[];
  onViewCard: (id: number) => void;
}

export default function MyRegistrationsList({ registrations, onViewCard }: MyRegistrationsListProps) {
  const getStatusBadge = (status: string) => {
    const styles: any = {
      aprovada: 'bg-green-100 text-green-800',
      pendente: 'bg-yellow-100 text-yellow-800',
      recusada: 'bg-red-100 text-red-800',
      aguardando_pagamento: 'bg-orange-100 text-orange-800'
    };
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-bold uppercase ${styles[status] || 'bg-gray-100'}`}>
        {status.replace('_', ' ')}
      </span>
    );
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4 text-gray-800 flex items-center gap-2">
        🎟️ Minhas Inscrições
      </h2>
      <div className="space-y-4">
        {registrations.length === 0 ? (
          <p className="text-gray-500 bg-gray-50 p-6 rounded-lg border border-dashed border-gray-300 text-center">
            Você ainda não se inscreveu em nenhum evento.
            <br />
            <Link to="/" className="text-indigo-600 font-bold hover:underline mt-2 inline-block">Explorar eventos</Link>
          </p>
        ) : (
          registrations.map(reg => (
            <div key={reg.id} className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm hover:shadow-md transition flex justify-between items-center">
              <div>
                <h3 className="font-bold text-lg text-gray-900">
                  {reg.event?.titulo || `Evento #${reg.event_id}`}
                </h3>
                <p className="text-sm text-gray-500">
                  Inscrito em: {new Date(reg.created_at).toLocaleDateString()}
                </p>
                <div className="mt-2">
                  {getStatusBadge(reg.status)}
                </div>
              </div>

              {reg.status === 'aprovada' && (
                <button
                  onClick={() => onViewCard(reg.id)}
                  className="bg-indigo-50 text-indigo-600 hover:bg-indigo-100 p-2 rounded-lg text-sm font-medium transition flex items-center gap-1"
                >
                  🎟️ Ver Cartão
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
