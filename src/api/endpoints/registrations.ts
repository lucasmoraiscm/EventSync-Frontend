import client from '../client';
import { Registration, VirtualCardData } from '../../types';

export const registrationsApi = {
  // Listar inscrições do usuário logado
  getMyRegistrations: () => client.get<Registration[]>('/registrations/me'),
  
  // Listar inscrições de um evento específico (Organizador)
  getByEvent: (eventId: number | string) => client.get<Registration[]>(`/events/${eventId}/registrations`),
  
  // Ações de gerenciamento
  approve: (id: number) => client.put(`/registrations/${id}/approve`),
  reject: (id: number) => client.put(`/registrations/${id}/reject`),
  confirmPayment: (id: number) => client.put(`/registrations/${id}/confirm-payment`),
  
  // Cartão Virtual
  getVirtualCard: (id: number) => client.get<VirtualCardData>(`/registrations/${id}/card`),
};
