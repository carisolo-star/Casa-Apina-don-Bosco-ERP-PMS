import React, { useState, useEffect } from 'react';
import { supabase } from "@/supabase";

export default function AccountTab() {
  const [accounts, setAccounts] = useState([]);
  const [tipologie, setTipologie] = useState([]);
  const [form, setForm] = useState({ nome_completo:'', telefono:'', email:'', status:'Potenziale', tipologia_id:'' });
  const [showTipologia, setShowTipologia] = useState(false);

  useEffect(()=>{ fetchAccounts(); fetchTipologie(); }, []);

  const fetchAccounts = async () => {
    const { data } = await supabase.from('accounts').select('*');
    setAccounts(data || []);
  };
  const fetchTipologie = async () => {
    const { data } = await supabase.from('tipologie').select('*').order('nome',{ascending:true});
    setTipologie(data || []);
  };

  const handleChange = e => setForm({...form, [e.target.name]: e.target.value});

  const handleSubmit = async e => {
    e.preventDefault();
    await supabase.from('accounts').insert([form]);
    setForm({ nome_completo:'', telefono:'', email:'', status:'Potenziale', tipologia_id:'' });
    fetchAccounts();
  };

  const handleNewTipologia = (t) => setTipologie(prev=>[...prev, t]);

  return (
    <div className="border p-4 rounded space-y-4">
      <button onClick={()=>setShowTipologia(true)} className="px-3 py-1 bg-green-500 text-white rounded">Nuova Tipologia</button>

      <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-3">
        <input name="nome_completo" value={form.nome_completo} onChange={handleChange} placeholder="Nome e Cognome" className="border p-2"/>
        <input name="telefono" value={form.telefono} onChange={handleChange} placeholder="Telefono" className="border p-2"/>
        <input name="email" value={form.email} onChange={handleChange} placeholder="Email" className="border p-2"/>
        <select name="status" value={form.status} onChange={handleChange} className="border p-2">
          <option>Potenziale</option>
          <option>Attivo</option>
          <option>Chiuso</option>
        </select>
        <select name="tipologia_id" value={form.tipologia_id} onChange={handleChange} className="border p-2 col-span-2">
          <option value="">Seleziona tipologia</option>
          {tipologie.map(t=><option key={t.id} value={t.id}>{t.nome}</option>)}
        </select>
        <button type="submit" className="col-span-2 px-4 py-2 bg-blue-500 text-white rounded">Crea Account</button>
      </form>

      {showTipologia && <TipologieModal onClose={()=>setShowTipologia(false)} onNewTipologia={handleNewTipologia}/>}
      
      <ul className="mt-4 space-y-1">
        {accounts.map(a=>(
          <li key={a.id} className="border p-2 rounded flex justify-between">
            <span>{a.nome_completo} - {a.email}</span>
            <span className="text-sm">{a.status}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
