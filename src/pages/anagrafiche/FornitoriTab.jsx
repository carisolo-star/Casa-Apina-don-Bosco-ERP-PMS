import React, { useEffect, useState } from "react";
import { supabase } from "../../supabase";
import TipoSelect from "./components/TipoSelect";
import AccountSelect from "./components/AccountSelect";
import CreaAccountModal from "./components/CreaAccountModal";
import { Table, Input, Button } from "@material-tailwind/react";

export default function FornitoriTab() {
  const [fornitori, setFornitori] = useState([]);
  const [showNewAccount, setShowNewAccount] = useState(false);

  const [form, setForm] = useState({
    ragione_sociale: "",
    account_id: null,
    status: "Potenziale",
    tipo_id: null,
    email: "",
  });

  useEffect(() => {
    load();
  }, []);

  async function load() {
    const { data } = await supabase
      .from("fornitori")
      .select(`
        *, 
        account(nome_cognome), 
        tipologie(nome, colore),
        fornitori_valore_totale(valore_totale),
        fornitori_valore_annuale(valore_annuale)
      `)
      .order("ragione_sociale", { ascending: true });
    setFornitori(data || []);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    await supabase.from("fornitori").insert(form);
    setForm({
      ragione_sociale: "",
      account_id: null,
      status: "Potenziale",
      tipo_id: null,
      email: "",
    });
    load();
  }

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Fornitori</h2>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6"
      >
        <Input
          label="Ragione Sociale"
          value={form.ragione_sociale}
          onChange={(e) => setForm({ ...form, ragione_sociale: e.target.value })}
        />

        <div className="flex items-center gap-2">
          <AccountSelect
            value={form.account_id}
            onChange={(v) => setForm({ ...form, account_id: v })}
          />
          <Button size="sm" onClick={() => setShowNewAccount(true)}>
            +
          </Button>
        </div>

        <select
          className="border rounded p-2"
          value={form.status}
          onChange={(e) => setForm({ ...form, status: e.target.value })}
        >
          <option>Potenziale</option>
          <option>Attivo</option>
          <option>Chiuso</option>
        </select>

        <TipoSelect
          categoria="fornitore"
          value={form.tipo_id}
          onChange={(v) => setForm({ ...form, tipo_id: v })}
        />

        <Input
          label="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <div className="col-span-full">
          <Button type="submit">Salva</Button>
        </div>
      </form>

      <Table className="w-full">
        <thead>
          <tr>
            <th>Ragione Sociale</th>
            <th>Account</th>
            <th>Status</th>
            <th>Tipologia</th>
            <th>Email</th>
            <th>Valore Totale</th>
            <th>Valore Anno</th>
          </tr>
        </thead>
        <tbody>
          {fornitori.map((f) => (
            <tr key={f.id}>
              <td>{f.ragione_sociale}</td>
              <td>{f.account?.nome_cognome}</td>
              <td>{f.status}</td>
              <td>
                {f.tipologie?.nome}
                {f.tipologie?.colore && (
                  <span
                    style={{
                      display: "inline-block",
                      width: "12px",
                      height: "12px",
                      borderRadius: "50%",
                      marginLeft: "8px",
                      background: f.tipologie.colore,
                    }}
                  ></span>
                )}
              </td>
              <td>{f.email}</td>
              <td>{f.fornitori_valore_totale?.valore_totale || 0}</td>
              <td>{f.fornitori_valore_annuale?.valore_annuale || 0}</td>
            </tr>
          ))}
        </tbody>
      </Table>

      {showNewAccount && (
        <CreaAccountModal
          onCreated={load}
          onClose={() => setShowNewAccount(false)}
        />
      )}
    </div>
  );
}
