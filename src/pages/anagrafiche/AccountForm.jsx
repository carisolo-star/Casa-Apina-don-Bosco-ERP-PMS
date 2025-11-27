import React, { useState, useEffect } from 'react';
import { supabase } from "@/supabase";

export default function AccountForm() {
  const [accounts, setAccounts] = useState([]);
  const [tipologie, setTipologie] = useState([]);
  const [form, setForm] = useState({ nome_completo: '', telefono: '', email: '', status: 'Potenziale', tipologia_id: '' });

  useEffect(() => {
    fetchAccounts();
    fetchTipologie();
  }, []);

  const fetchAccounts = async () => {
    const { data } = await supabase.from('accounts').select('*');
    setAccounts(data || []);
  };

  const fetchTipologie = async () => {
    const { data } = await supabase.from('tipologie').select('*').order('nome', { ascending: true });
    setTipologie(data || []);
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await supabase.from('accounts').insert([form]);
    setForm({ nome_completo: '', telefono: '', email: '', status: 'Potenziale', tipologia_id: '' });
    fetchAccounts();
  };

  return (
    <div className="border p-4 rounded-md">
      <h2 className="font-bold mb-2">Account</h2>
      <form onSubmit={handleSubmit} className="space-y-2">
        <input name="nome_completo" value={form.nome_completo} onChange={handleChange} placeholder="Nome e Cognome" className="border p-2 w-full"/>
        <input name="telefono" value={form.telefono} onChange={handleChange} placeholder="Telefono" className="border p-2 w-full"/>
        <input name="email" value={form.email} onChange={handleChange} placeholder="Email" className="border p-2 w-full"/>
        <select name="status" value={form.status} onChange={handleChange} className="border p-2 w-full">
          <option value="Potenziale">Potenziale</option>
          <option value="Attivo">Attivo</option>
          <option value="Chiuso">Chiuso</option>
        </select>
        <select name="tipologia_id" value={form.tipologia_id} onChange={handleChange} className="border p-2 w-full">
          <option value="">Seleziona Tipologia</option>
          {tipologie.map(t => <option key={t.id} value={t.id}>{t.nome}</option>)}
        </select>
        <button type="submit" className="bg-blue-500 text-white p-2 rounded">Crea Account</button>
      </form>
      <ul className="mt-4">
        {accounts.map(a => <li key={a.id}>{a.nome_completo} - {a.email} - {a.status}</li>)}
      </ul>
    </div>
  );
}
