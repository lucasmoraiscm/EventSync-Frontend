import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Registration } from '../types';

import { registrationsApi } from '../api/endpoints/registrations';
import { eventsApi } from '../api/endpoints/events';

import RegistrationsHeader from '../components/registrations/RegistrationsHeader';
import RegistrationsTable from '../components/registrations/RegistrationsTable';

export default function EventRegistrations() {
  const { id } = useParams<{ id: string }>();
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
        fetchRegistrations();
    }
  }, [id]);

  const fetchRegistrations = async () => {
    if (!id) return;
    try {
      const response = await registrationsApi.getByEvent(id);
      setRegistrations(response.data);
    } catch (error) {
      console.error("Erro ao buscar inscritos", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAction = async (regId: number, action: 'approve' | 'reject' | 'confirm-payment') => {
    try {
      switch (action) {
        case 'approve':
          await registrationsApi.approve(regId);
          break;
        case 'reject':
          await registrationsApi.reject(regId);
          break;
        case 'confirm-payment':
          await registrationsApi.confirmPayment(regId);
          break;
      }

      fetchRegistrations();
    } catch (error: any) {
      alert(error.response?.data?.detail || "Erro ao processar ação");
    }
  };

  const handleCheckin = async (userId: number) => {
    if (!id) return;
    try {
      await eventsApi.checkin(parseInt(id), userId);
      alert("Check-in realizado com sucesso! ✅");
      fetchRegistrations(); 
    } catch (error: any) {
      console.error(error);
      alert(error.response?.data?.detail || "Erro ao realizar check-in");
    }
  };

  if (loading) return <div className="p-8 text-center">Carregando gerenciador...</div>;

  return (
    <div className="container mx-auto p-6 max-w-6xl">
      <RegistrationsHeader />
      
      <RegistrationsTable 
        registrations={registrations} 
        onAction={handleAction} 
        onCheckin={handleCheckin} 
      />
    </div>
  );
}
