import React from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, Link } from 'react-router-dom';
import { RegisterInputs } from '../types';

import { authApi } from '../api/endpoints/auth';

import PersonalDataSection from '../components/auth/PersonalDataSection';
import AccountDataSection from '../components/auth/AccountDataSection';

export default function Register() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<RegisterInputs>({
    defaultValues: {
      role: 'participante',
      foto_url: 'https://i.pravatar.cc/150'
    }
  });
  
  const navigate = useNavigate();

  const onSubmit = async (data: RegisterInputs) => {
    try {
      await authApi.register(data);
      alert('Cadastro realizado com sucesso! Faça login.');
      navigate('/login');
    } catch (error: any) {
      const msg = error.response?.data?.detail || 'Erro ao cadastrar';
      alert(msg);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center py-10 px-4">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md border border-gray-200">
        
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800">Crie sua Conta</h2>
          <p className="text-gray-500 mt-2">Junte-se ao EventSync hoje</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          
          {/* Seção 1: Dados Pessoais */}
          <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
             <PersonalDataSection register={register} errors={errors} />
          </div>

          {/* Seção 2: Dados de Acesso */}
          <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
            <AccountDataSection register={register} errors={errors} />
          </div>

          <button 
            type="submit" 
            disabled={isSubmitting}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg transition shadow-md disabled:opacity-70"
          >
            {isSubmitting ? 'Cadastrando...' : 'Finalizar Cadastro'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-600">
          Já tem uma conta?{' '}
          <Link to="/login" className="text-green-600 font-bold hover:underline">
            Faça Login
          </Link>
        </p>
      </div>
    </div>
  );
}
