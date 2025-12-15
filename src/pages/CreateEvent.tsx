import React from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { EventInputs } from '../types';

import { eventsApi } from '../api/endpoints/events';

import BasicInfoSection from '../components/events/form/BasicInfoSection';
import DateAndLoadSection from '../components/events/form/DateAndLoadSection';
import RegistrationRulesSection from '../components/events/form/RegistrationRulesSection';

export default function CreateEvent() {
  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm<EventInputs>({
    defaultValues: {
      n_checkins_permitidos: 1,
      tipo: 'gratuito'
    }
  });
  
  const navigate = useNavigate();

  const onSubmit = async (data: EventInputs) => {
    try {
      const payload = {
        ...data,
        preco: data.preco ? parseFloat(data.preco.toString()) : 0.0,
        max_inscricoes: data.max_inscricoes ? parseInt(data.max_inscricoes.toString()) : null,
        n_checkins_permitidos: data.n_checkins_permitidos ? parseInt(data.n_checkins_permitidos.toString()) : 1,
        carga_horaria: data.carga_horaria ? parseInt(data.carga_horaria.toString()) : null,
        local_url: data.local_url || null,
        banner_url: data.banner_url || null,
      };

      await eventsApi.create(payload);
      alert('Evento criado com sucesso!');
      navigate('/dashboard');
    } catch (error: any) {
      console.error(error);
      const msg = error.response?.data?.detail || 'Erro ao criar evento.';
      alert(`Erro: ${JSON.stringify(msg)}`);
    }
  };

  return (
    <div className="container mx-auto p-6 max-w-3xl">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Criar Novo Evento</h1>
      
      <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-8 rounded-xl shadow-sm border border-gray-200 space-y-6">
        
        {/* Informações Básicas */}
        <BasicInfoSection register={register} errors={errors} />

        {/* Datas e Carga Horária */}
        <DateAndLoadSection register={register} />

        {/* Regras */}
        <RegistrationRulesSection register={register} watch={watch} />

        <button 
            type="submit" 
            disabled={isSubmitting}
            className="w-full bg-indigo-600 text-white py-3 rounded-lg font-bold hover:bg-indigo-700 transition shadow-md disabled:opacity-70"
        >
            {isSubmitting ? 'Salvando...' : 'Criar Rascunho do Evento'}
        </button>
      </form>
    </div>
  );
}
