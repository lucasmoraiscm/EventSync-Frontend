import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { EditProfileInputs } from '../types';

import { usersApi } from '../api/endpoints/users';

import ProfileAvatarSection from '../components/profile/ProfileAvatarSection';
import ProfileInfoSection from '../components/profile/ProfileInfoSection';
import ProfileVisibilitySection from '../components/profile/ProfileVisibilitySection';

export default function EditProfile() {
  const { user, refreshUser } = useAuth();
  const navigate = useNavigate();
  
  const { register, handleSubmit, reset, watch, formState: { errors, isSubmitting } } = useForm<EditProfileInputs>();
  
  const fotoUrlPreview = watch("foto_url");

  useEffect(() => {
    if (user) {
      reset({
        nome: user.nome,
        cidade: user.cidade,
        foto_url: user.foto_url,
        visibilidade_participacao: user.visibilidade_participacao
      });
    }
  }, [user, reset]);

  const onSubmit = async (data: EditProfileInputs) => {
    try {
      await usersApi.updateMe(data);
      await refreshUser();
      alert('Perfil atualizado com sucesso!');
      navigate('/dashboard');
    } catch (error: any) {
      console.error(error);
      const msg = error.response?.data?.detail || 'Erro ao atualizar perfil.';
      alert(msg);
    }
  };

  return (
    <div className="container mx-auto p-6 max-w-2xl">
      <h1 className="text-3xl font-bold mb-8 text-gray-800 border-b pb-4">Editar Perfil</h1>
      
      <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-8 rounded-xl shadow-sm border border-gray-200 space-y-8">
        
        <ProfileAvatarSection register={register} fotoUrlPreview={fotoUrlPreview} />
        
        <ProfileInfoSection register={register} errors={errors} />
        
        <ProfileVisibilitySection register={register} />

        <div className="flex gap-4 pt-4 border-t border-gray-100">
            <button 
                type="button" 
                onClick={() => navigate('/dashboard')}
                className="flex-1 py-3 px-4 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition"
            >
                Cancelar
            </button>
            <button 
                type="submit" 
                disabled={isSubmitting}
                className="flex-1 py-3 px-4 bg-indigo-600 text-white rounded-lg font-bold hover:bg-indigo-700 transition shadow-md disabled:opacity-70"
            >
                {isSubmitting ? 'Salvando...' : 'Salvar Alterações'}
            </button>
        </div>

      </form>
    </div>
  );
}
