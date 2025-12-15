import React from 'react';
import { UseFormRegister } from 'react-hook-form';
import { EventInputs } from '../../../types';

interface DateAndLoadSectionProps {
  register: UseFormRegister<EventInputs>;
}

export default function DateAndLoadSection({ register }: DateAndLoadSectionProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-700 border-b pb-2">Datas e Carga Horária</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block font-medium text-gray-700">Data Início</label>
          <input 
            type="datetime-local" 
            {...register("data_inicio", { required: true })} 
            className="w-full border p-2 rounded" 
          />
        </div>
        <div>
          <label className="block font-medium text-gray-700">Data Fim</label>
          <input 
            type="datetime-local" 
            {...register("data_fim", { required: true })} 
            className="w-full border p-2 rounded" 
          />
        </div>
        <div>
          <label className="block font-medium text-gray-700">Carga Horária (horas)</label>
          <input
            type="number"
            {...register("carga_horaria")}
            className="w-full border p-2 rounded"
            placeholder="Ex: 4"
          />
        </div>
      </div>
    </div>
  );
}
