import React, { useEffect, useState } from "react";
import { supabase } from "@/supabase";
import ColorTag from "./ColorTag";

export default function TipoSelect({ value, onChange, categoria }) {
  const [tipi, setTipi] = useState([]);
  const [newTipo, setNewTipo] = useState("");

  useEffect(() => {
    loadTipi();
  }, []);

  async function loadTipi() {
    const { data } = await supabase
      .from("tipologie")
      .select("*")
      .eq("categoria", categoria)
      .order("nome", { ascending: true });

    setTipi(data || []);
  }

  async function createTipo() {
    if (!newTipo.trim()) return;

    const color = "#" + Math.floor(Math.random() * 16777215).toString(16);

    await supabase.from("tipologie").insert({
      nome: newTipo,
      categoria,
      colore: color,
    });

    setNewTipo("");
    loadTipi();
  }

  return (
    <div className="tipo-select">
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">– Seleziona –</option>
        {tipi.map((t) => (
          <option key={t.id} value={t.id}>
            {t.nome}
          </option>
        ))}
      </select>

      {value && (
        <ColorTag
          colore={tipi.find((t) => t.id == value)?.colore}
        />
      )}

      <div className="new-tipo">
        <input
          placeholder="Nuova tipologia"
          value={newTipo}
          onChange={(e) => setNewTipo(e.target.value)}
        />
        <button type="button" onClick={createTipo}>+</button>
      </div>
    </div>
  );
}
