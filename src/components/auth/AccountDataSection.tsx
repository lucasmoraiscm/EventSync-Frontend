import React from 'react';
import { UseFormRegister, FieldErrors } from 'react-hook-form';
import { RegisterInputs } from '../../types';

interface AccountDataSectionProps {
  register: UseFormRegister<RegisterInputs>;
  errors: FieldErrors<RegisterInputs>;
}

export default function AccountDataSection({ register, errors }: AccountDataSectionProps) {
  return (
    <div className="space-y-4">
      {/* Email */}
      <div>
        <label className="block text-gray-700 text-sm font-bold mb-2">Email</label>
        <input 
          {...register("email", { required: "Email é obrigatório" })} 
          type="email" 
          className="w-full p-2 border rounded focus:ring-2 focus:ring-green-500 outline-none" 
          placeholder="seu@email.com" 
        />
        {errors.email && <span className="text-red-500 text-xs">{errors.email.message}</span>}
      </div>

      {/* Senha */}
      <div>
        <label className="block text-gray-700 text-sm font-bold mb-2">Senha</label>
        <input 
          {...register("senha", { 
            required: "Senha é obrigatória", 
            minLength: { value: 6, message: "Mínimo de 6 caracteres" } 
          })} 
          type="password" 
          className="w-full p-2 border rounded focus:ring-2 focus:ring-green-500 outline-none" 
          placeholder="******" 
        />
        {errors.senha && <span className="text-red-500 text-xs">{errors.senha.message}</span>}
      </div>

      {/* Role */}
      <div>
        <label className="block text-gray-700 text-sm font-bold mb-2">Tipo de Conta</label>
        <select 
          {...register("role")} 
          className="w-full p-2 border rounded bg-white focus:ring-2 focus:ring-green-500 outline-none"
        >
          <option value="participante">Participante</option>
          <option value="organizador">Organizador</option>
        </select>
        <p className="text-xs text-gray-500 mt-1">
            Organizadores podem criar eventos. Participantes podem se inscrever.
        </p>
      </div>
    </div>
  );
}
