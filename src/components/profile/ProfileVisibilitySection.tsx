import React from 'react';
import { UseFormRegister } from 'react-hook-form';
import { EditProfileInputs } from '../../types';

interface ProfileVisibilitySectionProps {
  register: UseFormRegister<EditProfileInputs>;
}

export default function ProfileVisibilitySection({ register }: ProfileVisibilitySectionProps) {
  return (
    <div className="bg-gray-50 p-4 rounded-lg flex items-center gap-3 border border-gray-100">
      <input 
        type="checkbox" 
        id="visibilidade"
        {...register("visibilidade_participacao")} 
        className="w-5 h-5 text-indigo-600 rounded focus:ring-indigo-500 border-gray-300" 
      />
      <label htmlFor="visibilidade" className="text-gray-700 cursor-pointer select-none">
        <span className="font-semibold">Perfil Público de Participação</span>
        <p className="text-sm text-gray-500">Permitir que outros vejam em quais eventos você está inscrito.</p>
      </label>
    </div>
  );
}
