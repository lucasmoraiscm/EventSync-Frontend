import React from 'react';
import { UseFormRegister, FieldErrors } from 'react-hook-form';
import { EventInputs } from '../../../types';

interface BasicInfoSectionProps {
  register: UseFormRegister<EventInputs>;
  errors: FieldErrors<EventInputs>;
}

export default function BasicInfoSection({ register, errors }: BasicInfoSectionProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-700 border-b pb-2">Informações Básicas</h2>

      <div>
        <label className="block font-medium text-gray-700">Título do Evento</label>
        <input 
          {...register("titulo", { required: "Título é obrigatório" })} 
          className="w-full border p-2 rounded focus:ring-2 focus:ring-indigo-500 outline-none" 
          placeholder="Ex: Workshop de React" 
        />
        {errors.titulo && <span className="text-red-500 text-sm">{errors.titulo.message}</span>}
      </div>

      <div>
        <label className="block font-medium text-gray-700">Descrição</label>
        <textarea 
          {...register("descricao")} 
          className="w-full border p-2 rounded h-24 focus:ring-2 focus:ring-indigo-500 outline-none" 
          placeholder="Detalhes sobre o evento..."
        ></textarea>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block font-medium text-gray-700">Local (Nome/Endereço)</label>
          <input 
            {...register("local", { required: true })} 
            className="w-full border p-2 rounded" 
            placeholder="Ex: Auditório A ou Online" 
          />
        </div>
        <div>
          <label className="block font-medium text-gray-700">Link do Local (Maps/Meet)</label>
          <input 
            {...register("local_url")} 
            className="w-full border p-2 rounded" 
            placeholder="https://maps.google..." 
          />
        </div>
      </div>

      <div>
        <label className="block font-medium text-gray-700">URL do Banner</label>
        <input 
          {...register("banner_url")} 
          className="w-full border p-2 rounded" 
          placeholder="https://..." 
        />
      </div>
    </div>
  );
}
