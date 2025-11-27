import React, { useEffect, useState } from "react";
import { supabase } from "@/supabase";
import ColorTag from "./ColorTag";

export default function AccountSelect({ value, onChange }) {
  const [accounts, setAccounts] = useState([]);

  useEffect(() => {
    loadAccounts();
  }, []);

  async function loadAccounts() {
    const { data } = await supabase
      .from("account")
      .select("*")
      .order("nome_cognome", { ascending: true });

    setAccounts(data || []);
  }

  return (
    <div className="account-select">
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">– Seleziona –</option>
        {accounts.map((a) => (
          <option key={a.id} value={a.id}>
            {a.nome_cognome}
          </option>
        ))}
      </select>
    </div>
  );
}
