import React, { useEffect, useState } from 'react';
import QRCode from 'react-qr-code';
import api from '../../api/client';
import { VirtualCardData } from '../../types';

interface VirtualCardModalProps {
  registrationId: number;
  onClose: () => void;
}

const VirtualCardModal: React.FC<VirtualCardModalProps> = ({ registrationId, onClose }) => {
  const [cardData, setCardData] = useState<VirtualCardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCard = async () => {
      try {
        const response = await api.get<VirtualCardData>(`/registrations/${registrationId}/card`);
        setCardData(response.data);
      } catch (err: any) {
        console.error(err);
        setError(err.response?.data?.detail || "Erro ao carregar cartão.");
      } finally {
        setLoading(false);
      }
    };

    fetchCard();
  }, [registrationId]);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full overflow-hidden relative animate-fade-in-up">
        
        {/* Botão Fechar */}
        <button 
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 z-10 bg-white rounded-full p-1"
        >
          ✕
        </button>

        {loading ? (
          <div className="p-10 text-center text-gray-500">Gerando seu cartão...</div>
        ) : error ? (
          <div className="p-8 text-center">
            <div className="text-red-500 mb-2">❌</div>
            <p className="text-gray-800">{error}</p>
            <button onClick={onClose} className="mt-4 text-indigo-600 hover:underline">Fechar</button>
          </div>
        ) : cardData && (
          <div className="flex flex-col">
            {/* Cabeçalho do Cartão */}
            <div className="bg-indigo-600 p-6 text-white text-center">
              <h2 className="text-lg font-bold leading-tight">{cardData.event_title}</h2>
              <span className="inline-block mt-2 px-3 py-1 bg-indigo-800 rounded-full text-xs uppercase tracking-wider">
                Participante Confirmado
              </span>
            </div>

            {/* Corpo com QR Code */}
            <div className="p-8 flex flex-col items-center bg-white">
              <div className="border-4 border-gray-900 p-2 rounded-lg mb-4">
                <QRCode 
                  value={cardData.qr_code_data} 
                  size={180} 
                  level="H"
                />
              </div>
              
              <h3 className="text-xl font-bold text-gray-800">{cardData.participant_name}</h3>
              <p className="text-sm text-gray-400 mt-1">ID Inscrição: #{cardData.registration_id}</p>
              
              <p className="text-xs text-center text-gray-400 mt-6 max-w-xs">
                Apresente este QR Code na entrada do evento para realizar o check-in.
              </p>
            </div>

            {/* Rodapé Decorativo */}
            <div className="bg-gray-50 p-4 border-t border-dashed border-gray-300 flex justify-between items-center text-xs text-gray-500">
              <span>EventSync</span>
              <span>Válido</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default VirtualCardModal;
