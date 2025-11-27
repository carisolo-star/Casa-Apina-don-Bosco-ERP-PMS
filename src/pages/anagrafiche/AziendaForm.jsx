import React, { useState, useEffect } from 'react';
import { supabase } from "@/supabase";

export default function AziendaForm() {
  const [aziende, setAziende] = useState([]);
  const [accounts, setAccounts] = useState([]);
  const [tipologie, setTipologie] = useState([]);
  const [form, setForm] = useState({ ragione_sociale: '', account_id: '', tipo: 'Cliente', status: 'Potenziale', tipologia_id: '', indirizzo: '', partita_iva: '', codice_fiscale: '', sdi: '', email: '' });

  useEffect(() => {
    fetchAziende();
    fetchAccounts();
    fetchTipologie();
  }, []);

  const fetchAziende = async () => {
    const { data } = await supabase.from('aziende').select('*');
    setAziende(data || []);
  };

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
    if(!form.email && form.account_id){
      const account = accounts.find(a => a.id === parseInt(form.account_id));
      form.email = account?.email || '';
    }
    await supabase.from('aziende').insert([form]);
    setForm({ ragione_sociale: '', account_id: '', tipo: 'Cliente', status: 'Potenziale', tipologia_id: '', indirizzo: '', partita_iva: '', codice_fiscale: '', sdi: '', email: '' });
    fetchAziende();
  };

  return (
    <div className="border p-4 rounded-md">
      <h2 className="font-bold mb-2">Clienti / Fornitori</h2>
      <form onSubmit={handleSubmit} className="space-y-2">
        <input name="ragione_sociale" value={form.ragione_sociale} onChange={handleChange} placeholder="Ragione Sociale" className="border p-2 w-full"/>
        <select name="tipo" value={form.tipo} onChange={handleChange} className="border p-2 w-full">
          <option value="Cliente">Cliente</option>
          <option value="Fornitore">Fornitore</option>
        </select>
        <select name="status" value={form.status} onChange={handleChange} className="border p-2 w-full">
          <option value="Potenziale">Potenziale</option>
          <option value="Attivo">Attivo</option>
          <option value="Chiuso">Chiuso</option>
        </select>
        <select name="tipologia_id" value={form.tipologia_id} onChange={handleChange} className="border p-2 w-full">
          <option value="">Seleziona Tipologia</option>
          {tipologie.map(t => <option key={t.id} value={t.id}>{t.nome}</option>)}
        </select>
        <select name="account_id" value={form.account_id} onChange={handleChange} className="border p-2 w-full">
          <option value="">Seleziona Account</option>
          {accounts.map(a => <option key={a.id} value={a.id}>{a.nome_completo}</option>)}
        </select>
        <input name="indirizzo" value={form.indirizzo} onChange={handleChange} placeholder="Indirizzo" className="border p-2 w-full"/>
        <input name="partita_iva" value={form.partita_iva} onChange={handleChange} placeholder="Partita IVA" className="border p-2 w-full"/>
        <input name="codice_fiscale" value={form.codice_fiscale} onChange={handleChange} placeholder="Codice Fiscale" className="border p-2 w-full"/>
        <input name="sdi" value={form.sdi} onChange={handleChange} placeholder="SDI" className="border p-2 w-full"/>
        <input name="email" value={form.email} onChange={handleChange} placeholder="Email (default Account)" className="border p-2 w-full"/>
        <button type="submit" className="bg-green-500 text-white p-2 rounded">Crea Azienda</button>
      </form>
      <ul className="mt-4">
        {aziende.map(a => <li key={a.id}>{a.ragione_sociale} - {a.tipo} - {a.status}</li>)}
      </ul>
    </div>
  );
}
