import React from 'react';

interface EventDescriptionProps {
  description: string;
}

export default function EventDescription({ description }: EventDescriptionProps) {
  return (
    <div className="prose max-w-none mb-8 text-gray-700 border-t border-gray-100 pt-6">
      <h3 className="text-xl font-semibold mb-4 text-gray-900">Sobre o evento</h3>
      <p className="whitespace-pre-line leading-relaxed text-gray-600">
        {description}
      </p>
    </div>
  );
}
