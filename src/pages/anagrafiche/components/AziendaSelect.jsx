import React, { useEffect, useState } from "react";
import { supabase } from "@/supabase";

export default function AziendaSelect({ value, onChange }) {
  const [aziende, setAziende] = useState([]);

  useEffect(() => {
    loadAziende();
  }, []);

  async function loadAziende() {
    const { data } = await supabase
      .from("aziende")
      .select("id, ragione_sociale")
      .order("ragione_sociale", { ascending: true });

    setAziende(data || []);
  }

  return (
    <select value={value} onChange={(e) => onChange(e.target.value)}>
      <option value="">– Seleziona –</option>
      {aziende.map((a) => (
        <option key={a.id} value={a.id}>
          {a.ragione_sociale}
        </option>
      ))}
    </select>
  );
}
