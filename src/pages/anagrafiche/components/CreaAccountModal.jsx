import React, { useState } from "react";
import { supabase } from "@/supabase";
import TipoSelect from "./TipoSelect";

export default function CreaAccountModal({ onClose, onCreated }) {
  const [form, setForm] = useState({
    nome_cognome: "",
    telefono: "",
    email: "",
    status: "Potenziale",
    tipo_id: null,
    azienda_id: null,
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    await supabase.from("account").insert(form);
    onCreated();
    onClose();
  }

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>Nuovo Account</h3>
        <form onSubmit={handleSubmit}>
          <input
            name="nome_cognome"
            placeholder="Nome e Cognome"
            value={form.nome_cognome}
            onChange={handleChange}
          />

          <input
            name="telefono"
            placeholder="Telefono"
            value={form.telefono}
            onChange={handleChange}
          />

          <input
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
          />

          <select name="status" value={form.status} onChange={handleChange}>
            <option>Potenziale</option>
            <option>Attivo</option>
            <option>Chiuso</option>
          </select>

          <TipoSelect
            categoria="account"
            value={form.tipo_id}
            onChange={(v) => setForm({ ...form, tipo_id: v })}
          />

          <button type="submit">Crea</button>
          <button type="button" onClick={onClose}>Annulla</button>
        </form>
      </div>
    </div>
  );
}
