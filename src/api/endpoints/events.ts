import client from '../client';
import { Event, EventInputs } from '../../types';

export const eventsApi = {
  // Listagem com filtros
  list: (params?: any) => client.get<Event[]>('/events/', { params }),
  
  // Detalhes
  getById: (id: number | string) => client.get<Event>(`/events/${id}`),
  
  // Criação e Edição
  create: (data: any) => client.post('/events/', data),
  update: (id: number | string, data: any) => client.put(`/events/${id}`, data),
  
  // Ações de Estado
  publish: (id: number) => client.post(`/events/${id}/publish`),
  finish: (id: number) => client.post(`/events/${id}/finish`),
  openInscriptions: (id: number) => client.post(`/events/${id}/open-inscriptions`),
  closeInscriptions: (id: number) => client.post(`/events/${id}/close-inscriptions`),
  
  // Ações de Participante
  register: (id: number) => client.post(`/events/${id}/register`),
  checkin: (eventId: number, userId: number) => client.post(`/events/${eventId}/checkin`, { user_id: userId }),
  
  // Exportação
  exportCsv: (id: number) => client.get(`/events/${id}/export`, { responseType: 'blob' }),
};
