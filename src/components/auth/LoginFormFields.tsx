import React from 'react';
import { UseFormRegister, FieldErrors } from 'react-hook-form';
import { LoginFormInputs } from '../../types';

interface LoginFormFieldsProps {
  register: UseFormRegister<LoginFormInputs>;
  errors: FieldErrors<LoginFormInputs>;
}

export default function LoginFormFields({ register, errors }: LoginFormFieldsProps) {
  return (
    <div className="space-y-4">
      {/* Email */}
      <div>
        <label className="block text-gray-700 text-sm font-bold mb-2">Email</label>
        <input 
          {...register("email", { required: "O email é obrigatório" })} 
          type="email"
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition" 
          placeholder="seu@email.com"
        />
        {errors.email && <span className="text-red-500 text-xs mt-1 block">{errors.email.message}</span>}
      </div>

      {/* Senha */}
      <div>
        <label className="block text-gray-700 text-sm font-bold mb-2">Senha</label>
        <input 
          {...register("senha", { required: "A senha é obrigatória" })} 
          type="password"
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition" 
          placeholder="********"
        />
        {errors.senha && <span className="text-red-500 text-xs mt-1 block">{errors.senha.message}</span>}
      </div>
    </div>
  );
}
