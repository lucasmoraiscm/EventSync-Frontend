import React from 'react';
import { UseFormRegister, UseFormWatch } from 'react-hook-form';
import { EventInputs } from '../../../types';

interface RegistrationRulesSectionProps {
  register: UseFormRegister<EventInputs>;
  watch: UseFormWatch<EventInputs>;
}

export default function RegistrationRulesSection({ register, watch }: RegistrationRulesSectionProps) {
  const tipoEvento = watch("tipo");

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-700 border-b pb-2">Regras de Inscrição</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block font-medium text-gray-700">Tipo</label>
          <select {...register("tipo")} className="w-full border p-2 rounded bg-white">
            <option value="gratuito">Gratuito</option>
            <option value="pago">Pago</option>
          </select>
        </div>
        <div>
          <label className="block font-medium text-gray-700">Preço (R$)</label>
          <input
            type="number"
            step="0.01"
            disabled={tipoEvento === 'gratuito'}
            {...register("preco")}
            className="w-full border p-2 rounded disabled:bg-gray-100"
          />
        </div>
        <div>
          <label className="block font-medium text-gray-700">Máx. Participantes</label>
          <input
            type="number"
            {...register("max_inscricoes")}
            className="w-full border p-2 rounded"
            placeholder="Ilimitado se vazio"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block font-medium text-gray-700">Nº de Check-ins Exigidos</label>
          <input
            type="number"
            {...register("n_checkins_permitidos", { min: 1 })}
            className="w-full border p-2 rounded"
            defaultValue={1}
          />
          <span className="text-xs text-gray-500">Quantas vezes o participante deve registrar presença?</span>
        </div>
      </div>

      <div className="bg-blue-50 p-4 rounded-lg flex items-center gap-2 border border-blue-100">
        <input type="checkbox" {...register("exige_aprovacao")} id="aprovacao" className="w-5 h-5 text-blue-600" />
        <label htmlFor="aprovacao" className="text-gray-800 font-medium cursor-pointer">
          Exigir aprovação manual das inscrições?
        </label>
      </div>
    </div>
  );
}
