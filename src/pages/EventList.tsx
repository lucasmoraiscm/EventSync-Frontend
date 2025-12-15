import React, { useEffect, useState } from 'react';

import { eventsApi } from '../api/endpoints/events';

import { Event } from '../types';
import EventGrid from '../components/events/list/EventGrid';

export default function EventList() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await eventsApi.list();
        setEvents(res.data);
      } catch (error) {
        console.error("Erro ao carregar os eventos", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  if (loading) {
    return (
      <div className="container mx-auto p-4 py-12 text-center">
        <div className="animate-pulse flex flex-col items-center">
          <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="h-64 bg-gray-200 rounded w-full"></div>
        </div>
        <p className="text-gray-500 mt-4">Carregando eventos...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 border-l-4 border-indigo-600 pl-4">
          Próximos Eventos
        </h1>
      </div>
      
      <EventGrid events={events} />
    </div>
  );
}
