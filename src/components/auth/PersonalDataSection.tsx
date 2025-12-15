import React from 'react';
import { UseFormRegister, FieldErrors } from 'react-hook-form';
import { RegisterInputs } from '../../types';

interface PersonalDataSectionProps {
  register: UseFormRegister<RegisterInputs>;
  errors: FieldErrors<RegisterInputs>;
}

export default function PersonalDataSection({ register, errors }: PersonalDataSectionProps) {
  return (
    <div className="space-y-4">
      {/* Nome */}
      <div>
        <label className="block text-gray-700 text-sm font-bold mb-2">Nome Completo</label>
        <input 
          {...register("nome", { required: "Nome é obrigatório" })} 
          className="w-full p-2 border rounded focus:ring-2 focus:ring-green-500 outline-none" 
          placeholder="Seu nome" 
        />
        {errors.nome && <span className="text-red-500 text-xs">{errors.nome.message}</span>}
      </div>

      {/* Cidade */}
      <div>
        <label className="block text-gray-700 text-sm font-bold mb-2">Cidade</label>
        <input 
          {...register("cidade", { required: "Cidade é obrigatória" })} 
          className="w-full p-2 border rounded focus:ring-2 focus:ring-green-500 outline-none" 
          placeholder="Sua cidade" 
        />
        {errors.cidade && <span className="text-red-500 text-xs">{errors.cidade.message}</span>}
      </div>

      {/* Foto URL */}
      <div>
        <label className="block text-gray-700 text-sm font-bold mb-2">URL da Foto</label>
        <input 
          {...register("foto_url")} 
          className="w-full p-2 border rounded focus:ring-2 focus:ring-green-500 outline-none" 
          placeholder="https://..." 
        />
        <p className="text-xs text-gray-400 mt-1">Cole o link de uma imagem para seu perfil.</p>
      </div>
    </div>
  );
}
