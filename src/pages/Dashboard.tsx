import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Event, Registration } from '../types';

import { eventsApi } from '../api/endpoints/events';
import { registrationsApi } from '../api/endpoints/registrations';

import VirtualCardModal from '../components/registrations/VirtualCardModal';
import DashboardHeader from '../components/dashboard/DashboardHeader';
import MyRegistrationsList from '../components/dashboard/MyRegistrationsList';
import OrganizerEventsList from '../components/dashboard/OrganizerEventsList';

export default function Dashboard() {
  const { user } = useAuth();
  const [myEvents, setMyEvents] = useState<Event[]>([]);
  const [myRegistrations, setMyRegistrations] = useState<Registration[]>([]);
  const [selectedRegistrationId, setSelectedRegistrationId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchData();
    }
  }, [user]);

  const fetchData = async () => {
    try {
      const regRes = await registrationsApi.getMyRegistrations();
      setMyRegistrations(regRes.data);

      if (user?.role === 'organizador') {
        const eventsRes = await eventsApi.list({ organizador_id: user.id });
        setMyEvents(eventsRes.data);
      }
    } catch (error) {
      console.error("Erro ao carregar dashboard", error);
    } finally {
      setLoading(false);
    }
  };

  const handlePublish = async (eventId: number) => {
    if (!window.confirm("Deseja realmente publicar este evento?")) return;
    try {
      await eventsApi.publish(eventId);
      alert("Evento publicado! 🚀");
      fetchData();
    } catch (error) {
      alert("Erro ao publicar evento.");
    }
  };

  const handleOpenInscriptions = async (eventId: number) => {
    try {
      await eventsApi.openInscriptions(eventId);
      alert("Inscrições abertas!");
      fetchData();
    } catch (error) {
      alert("Erro ao abrir inscrições.");
    }
  };

  const handleCloseInscriptions = async (eventId: number) => {
    if (!window.confirm("Encerrar inscrições?")) return;
    try {
      await eventsApi.closeInscriptions(eventId);
      alert("Inscrições encerradas.");
      fetchData();
    } catch (error) {
      alert("Erro ao encerrar inscrições.");
    }
  };

  const handleFinishEvent = async (eventId: number) => {
    if (!window.confirm("Finalizar evento? Isso libera certificados.")) return;
    try {
      await eventsApi.finish(eventId);
      alert("Evento finalizado! 🎉");
      fetchData();
    } catch (error) {
      alert("Erro ao finalizar evento.");
    }
  };

  const handleExport = async (eventId: number) => {
    try {
      const response = await eventsApi.exportCsv(eventId);
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `inscritos_evento_${eventId}.csv`);
      document.body.appendChild(link);
      link.click();
      link.parentNode?.removeChild(link);
    } catch (error) {
      alert("Erro ao exportar relatório.");
    }
  };

  if (!user) return null;
  if (loading) return <div className="p-8 text-center">Carregando painel...</div>;

  return (
    <div className="container mx-auto p-6 max-w-6xl">
      
      <DashboardHeader user={user} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Minhas Inscrições */}
        <MyRegistrationsList 
          registrations={myRegistrations} 
          onViewCard={setSelectedRegistrationId} 
        />

        {/* Meus Eventos (Organizador) */}
        {user.role === 'organizador' && (
          <OrganizerEventsList 
            events={myEvents}
            onPublish={handlePublish}
            onOpenInscriptions={handleOpenInscriptions}
            onCloseInscriptions={handleCloseInscriptions}
            onFinishEvent={handleFinishEvent}
            onExport={handleExport}
          />
        )}
      </div>

      {selectedRegistrationId && (
        <VirtualCardModal 
          registrationId={selectedRegistrationId} 
          onClose={() => setSelectedRegistrationId(null)} 
        />
      )}
    </div>
  );
}
