import React from 'react';
import { Registration } from '../../types';
import RegistrationRow from './RegistrationRow';

interface RegistrationsTableProps {
  registrations: Registration[];
  onAction: (regId: number, action: 'approve' | 'reject' | 'confirm-payment') => void;
  onCheckin: (userId: number) => void;
}

export default function RegistrationsTable({ registrations, onAction, onCheckin }: RegistrationsTableProps) {
  
  if (registrations.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow p-8 text-center text-gray-500 border border-gray-200">
        Nenhum inscrito encontrado para este evento até o momento.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden border border-gray-200">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Participante</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
            <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Check-ins</th>
            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Ações</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {registrations.map((reg) => (
            <RegistrationRow 
              key={reg.id} 
              registration={reg} 
              onAction={onAction} 
              onCheckin={onCheckin} 
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
