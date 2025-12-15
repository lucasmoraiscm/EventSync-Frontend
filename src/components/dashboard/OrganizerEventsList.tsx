import React from 'react';
import { Link } from 'react-router-dom';
import { Event } from '../../types';

interface OrganizerEventsListProps {
  events: Event[];
  onPublish: (id: number) => void;
  onOpenInscriptions: (id: number) => void;
  onCloseInscriptions: (id: number) => void;
  onFinishEvent: (id: number) => void;
  onExport: (id: number) => void;
}

export default function OrganizerEventsList({
  events,
  onPublish,
  onOpenInscriptions,
  onCloseInscriptions,
  onFinishEvent,
  onExport
}: OrganizerEventsListProps) {
  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          📋 Meus Eventos
        </h2>
        <Link to="/events/new" className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-bold shadow transition">
          + Criar Novo
        </Link>
      </div>

      <div className="space-y-4">
        {events.length === 0 ? (
          <p className="text-gray-500 bg-gray-50 p-6 rounded-lg border border-dashed border-gray-300 text-center">
            Você ainda não criou nenhum evento.
          </p>
        ) : (
          events.map(evt => (
            <div key={evt.id} className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm hover:shadow-md transition">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-lg text-gray-900">{evt.titulo}</h3>
                  <p className="text-sm text-gray-500">
                    {new Date(evt.data_inicio).toLocaleDateString()} • {evt.local}
                  </p>
                </div>
                <span className="text-xs font-bold bg-gray-100 text-gray-600 px-2 py-1 rounded uppercase">
                  {evt.status.replace('_', ' ')}
                </span>
              </div>
              <div className="mt-4 flex flex-col gap-2">

                <div className="flex gap-2">
                  {evt.status === 'rascunho' && (
                    <button
                      onClick={() => onPublish(evt.id)}
                      className="flex-1 bg-green-600 text-white hover:bg-green-700 py-2 rounded text-sm font-bold shadow-sm"
                    >
                      🚀 Publicar
                    </button>
                  )}

                  {(evt.status === 'publicado' || evt.status === 'inscricoes_encerradas') && (
                    <button
                      onClick={() => onOpenInscriptions(evt.id)}
                      className="flex-1 bg-blue-600 text-white hover:bg-blue-700 py-2 rounded text-sm font-bold shadow-sm"
                    >
                      📢 Abrir Inscrições
                    </button>
                  )}

                  {evt.status === 'inscricoes_abertas' && (
                    <button
                      onClick={() => onCloseInscriptions(evt.id)}
                      className="flex-1 bg-red-500 text-white hover:bg-red-600 py-2 rounded text-sm font-bold shadow-sm"
                    >
                      🛑 Encerrar Inscrições
                    </button>
                  )}

                  {(evt.status === 'inscricoes_encerradas' || evt.status === 'inscricoes_abertas') && (
                    <button
                      onClick={() => onFinishEvent(evt.id)}
                      className="flex-1 bg-gray-800 text-white hover:bg-black py-2 rounded text-sm font-bold shadow-sm border border-gray-600"
                    >
                      🏁 Finalizar Evento
                    </button>
                  )}

                  {evt.status === 'finalizado' && (
                    <span className="flex-1 text-center bg-gray-100 text-gray-500 py-2 rounded text-sm font-bold border border-gray-200 cursor-default">
                      ✅ Evento Concluído
                    </span>
                  )}
                </div>

                <div className="flex gap-2">
                  <Link
                    to={`/events/${evt.id}/edit`}
                    className="flex-1 text-center bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 rounded text-sm font-medium"
                  >
                    ✏️ Editar
                  </Link>

                  <Link
                    to={`/events/${evt.id}/registrations`}
                    className="flex-1 text-center bg-purple-50 text-purple-700 hover:bg-purple-100 py-2 rounded text-sm font-medium border border-purple-200"
                  >
                    👥 Gerenciar Inscritos
                  </Link>

                  <Link
                    to={`/event/${evt.id}`}
                    className="flex-1 text-center bg-indigo-50 text-indigo-700 hover:bg-indigo-100 py-2 rounded text-sm font-medium"
                  >
                    Ver Página
                  </Link>

                  <button
                    onClick={() => onExport(evt.id)}
                    className="flex-1 text-center border border-gray-300 text-gray-600 hover:bg-gray-50 py-2 rounded text-sm font-medium"
                  >
                    Relatório
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
