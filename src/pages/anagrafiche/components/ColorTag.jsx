import React from 'react';

/**
 * Componente per la visualizzazione di Tag colorati (es. Tipologia, Stato).
 * @param {{ text: string, color: string, isStatus: boolean }} props
 */
const ColorTag = ({ text, color, isStatus = false }) => {
  if (!text) return null;

  // Classi di base per tutti i tag
  const baseClasses = "inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold leading-5";

  // Gestione del colore per i tag di Tipologia (usa il colore custom dal DB)
  if (!isStatus && color) {
    return (
      <span 
        className={`${baseClasses} text-white shadow-md`}
        style={{ backgroundColor: color }}
      >
        {text}
      </span>
    );
  }

  // Gestione dei colori per gli Status (usa classi predefinite Tailwind per consistenza)
  let statusClasses = '';
  switch (text) {
    case 'Attivo':
      statusClasses = 'bg-green-100 text-green-800';
      break;
    case 'Potenziale':
      statusClasses = 'bg-yellow-100 text-yellow-800';
      break;
    case 'Chiuso':
      statusClasses = 'bg-red-100 text-red-800';
      break;
    default:
      statusClasses = 'bg-gray-100 text-gray-500';
  }

  return (
    <span className={`${baseClasses} ${statusClasses}`}>
      {text}
    </span>
  );
};

export default ColorTag;