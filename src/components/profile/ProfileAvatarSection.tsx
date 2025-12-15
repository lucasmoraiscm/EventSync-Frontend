import React from 'react';
import { UseFormRegister } from 'react-hook-form';
import { EditProfileInputs } from '../../types';

interface ProfileAvatarSectionProps {
  register: UseFormRegister<EditProfileInputs>;
  fotoUrlPreview: string;
}

export default function ProfileAvatarSection({ register, fotoUrlPreview }: ProfileAvatarSectionProps) {
  return (
    <div className="space-y-6">
      <div className="flex justify-center">
        <img 
          src={fotoUrlPreview || "https://via.placeholder.com/150"} 
          alt="Preview" 
          className="w-32 h-32 rounded-full object-cover border-4 border-indigo-100 shadow-sm"
          onError={(e) => e.currentTarget.src = "https://via.placeholder.com/150"}
        />
      </div>

      <div>
        <label className="block text-gray-700 font-semibold mb-2">URL da Foto</label>
        <input 
          {...register("foto_url")} 
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition" 
          placeholder="https://..."
        />
      </div>
    </div>
  );
}
