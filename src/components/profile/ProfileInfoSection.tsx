import React from 'react';
import { UseFormRegister, FieldErrors } from 'react-hook-form';
import { EditProfileInputs } from '../../types';

interface ProfileInfoSectionProps {
  register: UseFormRegister<EditProfileInputs>;
  errors: FieldErrors<EditProfileInputs>;
}

export default function ProfileInfoSection({ register, errors }: ProfileInfoSectionProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="col-span-2">
        <label className="block text-gray-700 font-semibold mb-2">Nome</label>
        <input 
          {...register("nome", { required: "Nome é obrigatório" })} 
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition" 
        />
        {errors.nome && <span className="text-red-500 text-sm">{errors.nome.message}</span>}
      </div>

      <div className="col-span-2">
        <label className="block text-gray-700 font-semibold mb-2">Cidade</label>
        <input 
          {...register("cidade")} 
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition" 
        />
      </div>
    </div>
  );
}
