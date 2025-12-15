import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { EventInputs } from '../types';

import { eventsApi } from '../api/endpoints/events';

import BasicInfoSection from '../components/events/form/BasicInfoSection';
import DateAndLoadSection from '../components/events/form/DateAndLoadSection';
import RegistrationRulesSection from '../components/events/form/RegistrationRulesSection';

export default function EditEvent() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [loadingData, setLoadingData] = useState(true);

  const { register, handleSubmit, setValue, watch, formState: { errors, isSubmitting } } = useForm<EventInputs>();

  const formatDateForInput = (isoString: string) => {
    if (!isoString) return '';
    const date = new Date(isoString);
    const offset = date.getTimezoneOffset();
    const adjustedDate = new Date(date.getTime() - (offset * 60 * 1000));
    return adjustedDate.toISOString().slice(0, 16);
  };

  useEffect(() => {
    if (id) {
        loadEventDetails(id);
    }
  }, [id]);

  const loadEventDetails = async (eventId: string) => {
    try {
      const response = await eventsApi.getById(eventId);
      const evt = response.data;

      if (user && evt.organizador_id !== user.id) {
        alert("Você não tem permissão para editar este evento.");
        navigate('/dashboard');
        return;
      }

      setValue('titulo', evt.titulo);
      setValue('descricao', evt.descricao);
      setValue('local', evt.local);
      setValue('local_url', evt.local_url || '');
      setValue('data_inicio', formatDateForInput(evt.data_inicio));
      setValue('data_fim', formatDateForInput(evt.data_fim));
      setValue('tipo', evt.tipo);
      setValue('preco', evt.preco);
      setValue('exige_aprovacao', evt.exige_aprovacao);
      setValue('banner_url', evt.banner_url || '');
      setValue('max_inscricoes', evt.max_inscricoes ?? null);
      setValue('n_checkins_permitidos', evt.n_checkins_permitidos);
      setValue('carga_horaria', evt.carga_horaria ?? null);

      setLoadingData(false);
    } catch (error) {
      console.error("Erro ao carregar evento", error);
      alert("Erro ao carregar dados do evento.");
      navigate('/dashboard');
    }
  };

  const onSubmit = async (data: EventInputs) => {
    if (!id) return;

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

      await eventsApi.update(id, payload);
      
      alert('Evento atualizado com sucesso!');
      navigate('/dashboard');
    } catch (error: any) {
      console.error(error);
      const msg = error.response?.data?.detail || 'Erro ao atualizar evento.';
      alert(`Erro: ${JSON.stringify(msg)}`);
    }
  };

  if (loadingData) return <div className="p-10 text-center">Carregando dados...</div>;

  return (
    <div className="container mx-auto p-6 max-w-3xl">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Editar Evento</h1>
      
      <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-8 rounded-xl shadow-sm border border-gray-200 space-y-6">
        
        {/* Componentes*/}
        <BasicInfoSection register={register} errors={errors} />
        
        <DateAndLoadSection register={register} />
        
        <RegistrationRulesSection register={register} watch={watch} />

        <div className="flex gap-4 pt-4">
            <button 
                type="button"
                onClick={() => navigate('/dashboard')}
                className="flex-1 bg-gray-200 text-gray-800 py-3 rounded-lg font-bold hover:bg-gray-300 transition"
            >
                Cancelar
            </button>
            <button 
                type="submit" 
                disabled={isSubmitting}
                className="flex-1 bg-indigo-600 text-white py-3 rounded-lg font-bold hover:bg-indigo-700 transition shadow-md disabled:opacity-70"
            >
                {isSubmitting ? 'Salvando...' : 'Salvar Alterações'}
            </button>
        </div>
      </form>
    </div>
  );
}
