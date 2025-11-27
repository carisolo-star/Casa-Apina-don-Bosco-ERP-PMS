import React, { useState } from "react";
import { supabase } from "@/supabase";
import TipoSelect from "./TipoSelect";

export default function CreaAziendaModal({ onClose, onCreated }) {
  const [form, setForm] = useState({
    ragione_sociale: "",
    tipo_id: null,
    status: "Potenziale",
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    await supabase.from("aziende").insert(form);
    onCreated();
    onClose();
  }

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>Nuova Azienda</h3>

        <form onSubmit={handleSubmit}>
          <input
            name="ragione_sociale"
            placeholder="Ragione Sociale"
            value={form.ragione_sociale}
            onChange={handleChange}
          />

          <select name="status" value={form.status} onChange={handleChange}>
            <option>Potenziale</option>
            <option>Attivo</option>
            <option>Chiuso</option>
          </select>

          <TipoSelect
            categoria="azienda"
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
