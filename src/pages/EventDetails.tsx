import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Event } from '../types';

import { eventsApi } from '../api/endpoints/events';

import EventHeader from '../components/events/details/EventHeader';
import EventDescription from '../components/events/details/EventDescription';
import EventActionBar from '../components/events/details/EventActionBar';

export default function EventDetails() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (id) loadEvent(id);
  }, [id]);

  const loadEvent = async (eventId: string) => {
    try {
      const res = await eventsApi.getById(eventId);
      setEvent(res.data);
    } catch (error) {
      console.error("Erro ao carregar evento", error);
    }
  };

  const handleRegister = async () => {
    if (!user) return alert("Faça login para se inscrever");
    if (!event) return;

    setLoading(true);

    try {
      await eventsApi.register(event.id);
      alert("Inscrição realizada com sucesso!");
      loadEvent(event.id.toString());
    } catch (error: any) {
      const msg = error.response?.data?.detail || "Erro ao se inscrever";
      alert(msg);
    } finally {
      setLoading(false);
    }
  };

  const getButtonText = () => {
    if (loading) return 'Processando...';
    if (!event) return 'Carregando...'; 

    if (event.status === 'inscricoes_encerradas') return 'Inscrições Encerradas';
    if (event.status === 'finalizado') return 'Evento Finalizado';
    if (event.status === 'rascunho') return 'Em Breve';
    if (event.status === 'publicado') return 'Inscrições em Breve';
    return 'Inscrever-se agora';
  };

  const isButtonDisabled = 
      loading || 
      !event || 
      event.status !== 'inscricoes_abertas';

  if (!event) return <div className="p-8 text-center text-gray-500">Carregando detalhes do evento...</div>;

  return (
    <div className="container mx-auto p-6 max-w-4xl animate-fade-in-up">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden pb-8">
        
        {/* Cabeçalho Visual */}
        <div className="p-0"> 
           <EventHeader event={event} />
        </div>
        
        {/* Conteúdo com Padding */}
        <div className="px-8">
          
          <EventDescription description={event.descricao} />

          <EventActionBar 
            event={event}
            onRegister={handleRegister}
            isDisabled={isButtonDisabled}
            buttonText={getButtonText()}
          />

        </div>
      </div>
    </div>
  );
}
