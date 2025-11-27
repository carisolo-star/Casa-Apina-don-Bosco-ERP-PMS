import React, { useState } from 'react';
import { supabase } from "@/supabase";

export default function TipologieModal({ onClose, onNewTipologia }) {
  const [nome, setNome] = useState('');
  const [colore, setColore] = useState('#000000');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { data } = await supabase.from('tipologie').insert([{ nome, colore }]);
    if(data) onNewTipologia(data[0]);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
      <div className="bg-white p-6 rounded w-96">
        <h2 className="text-xl font-bold mb-4">Nuova Tipologia</h2>
        <form onSubmit={handleSubmit} className="space-y-3">
          <input type="text" placeholder="Nome tipologia" value={nome} onChange={e=>setNome(e.target.value)} className="border p-2 w-full"/>
          <input type="color" value={colore} onChange={e=>setColore(e.target.value)} className="w-full h-10 p-0 border-0"/>
          <div className="flex justify-end space-x-2">
            <button type="button" onClick={onClose} className="px-4 py-2 border rounded">Annulla</button>
            <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded">Crea</button>
          </div>
        </form>
      </div>
    </div>
  );
}
