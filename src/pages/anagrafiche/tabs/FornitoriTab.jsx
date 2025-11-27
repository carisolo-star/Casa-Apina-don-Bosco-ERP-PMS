import React, { useState, useEffect } from "react";
import { supabase } from "@/supabase";
import TipoSelect from "../components/TipoSelect";
import AccountSelect from "../components/AccountSelect";
import CreaAccountModal from "../components/CreaAccountModal";

export default function FornitoriTab() {
  const [fornitori, setFornitori] = useState([]);
  const [form, setForm] = useState({
    ragione_sociale: "",
    account_id: null,
    status: "Potenziale",
    tipo_id: null,
  });

  const [showCreateAccount, setShowCreateAccount] = useState(false);

  useEffect(() => {
    loadFornitori();
  }, []);

  async function loadFornitori() {
    const { data, error } = await supabase
      .from("fornitori")
      .select("*, account:account_id(nome_cognome)");
    if (!error) setFornitori(data);
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    await supabase.from("fornitori").insert(form);
    setForm({
      ragione_sociale: "",
      account_id: null,
      status: "Potenziale",
      tipo_id: null,
    });
    loadFornitori();
  }

  return (
    <div className="anagrafica-container">
      <h2>Fornitori</h2>

      <form className="anagrafica-form" onSubmit={handleSubmit}>
        <div className="row">
          <label>Ragione Sociale</label>
          <input
            name="ragione_sociale"
            value={form.ragione_sociale}
            onChange={handleChange}
          />
        </div>

        <div className="row">
          <label>Account collegato</label>
          <AccountSelect
            value={form.account_id}
            onChange={(v) => setForm({ ...form, account_id: v })}
          />
          <button
            type="button"
            className="mini-btn"
            onClick={() => setShowCreateAccount(true)}
          >
            + Nuovo Account
          </button>
        </div>

        <div className="row">
          <label>Status</label>
          <select name="status" value={form.status} onChange={handleChange}>
            <option>Potenziale</option>
            <option>Attivo</option>
            <option>Chiuso</option>
          </select>
        </div>

        <div className="row">
          <label>Tipologia</label>
          <TipoSelect
            value={form.tipo_id}
            onChange={(v) => setForm({ ...form, tipo_id: v })}
            categoria="fornitore"
          />
        </div>

        <button type="submit" className="primary-btn">Salva Fornitore</button>
      </form>

      <h3>Elenco Fornitori</h3>
      <div className="list">
        {fornitori.map((f) => (
          <div key={f.id} className="list-item">
            <strong>{f.ragione_sociale}</strong>
            <br />
            <span>{f.account?.nome_cognome}</span>
          </div>
        ))}
      </div>

      {showCreateAccount && (
        <CreaAccountModal
          onClose={() => setShowCreateAccount(false)}
          onCreated={loadFornitori}
        />
      )}
    </div>
  );
}
