import React, { useState, useEffect } from 'react';
import { supabase } from "@/supabase";

export default function ClientiFornitori() {
  const [aziende, setAziende] = useState([]);

  useEffect(() => {
    fetchAziende();
  }, []);

  const fetchAziende = async () => {
    const { data } = await supabase.from('aziende').select(`
      id, ragione_sociale, tipo, status, tipologia_id, account_id,
      account:accounts(id,nome_completo,email),
      fatture!inner(importo,anno)
    `);
    setAziende(data || []);
  };

  const calcFatturato = (azienda) => {
    const anno_corrente = new Date().getFullYear();
    const anno_corrente_total = azienda.fatture?.filter(f => f.anno === anno_corrente).reduce((sum,f)=>sum+parseFloat(f.importo),0) || 0;
    const totale = azienda.fatture?.reduce((sum,f)=>sum+parseFloat(f.importo),0) || 0;
    return { anno_corrente_total, totale };
  };

  return (
    <div className="border p-4 rounded-md">
      <h2 className="font-bold mb-2">Clienti / Fornitori - Rollup Fatturato</h2>
      <table className="table-auto w-full border">
        <thead>
          <tr>
            <th className="border px-2">Ragione Sociale</th>
            <th className="border px-2">Tipo</th>
            <th className="border px-2">Status</th>
            <th className="border px-2">Account</th>
            <th className="border px-2">Fatturato Anno</th>
            <th className="border px-2">Fatturato Totale</th>
          </tr>
        </thead>
        <tbody>
          {aziende.map(a => {
            const fatturato = calcFatturato(a);
            return (
              <tr key={a.id}>
                <td className="border px-2">{a.ragione_sociale}</td>
                <td className="border px-2">{a.tipo}</td>
                <td className="border px-2">{a.status}</td>
                <td className="border px-2">{a.account?.nome_completo}</td>
                <td className="border px-2">{fatturato.anno_corrente_total.toFixed(2)} €</td>
                <td className="border px-2">{fatturato.totale.toFixed(2)} €</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
