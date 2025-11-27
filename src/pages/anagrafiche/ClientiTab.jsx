import React, { useEffect, useState } from "react";
import { supabase } from "../../supabase";
import TipoSelect from "./components/TipoSelect";
import AccountSelect from "./components/AccountSelect";
import CreaAccountModal from "./components/CreaAccountModal";
import { Table, Input, Button } from "@material-tailwind/react";

export default function ClientiTab() {
  const [clienti, setClienti] = useState([]);
  const [showNewAccount, setShowNewAccount] = useState(false);

  const [form, setForm] = useState({
    ragione_sociale: "",
    account_id: null,
    status: "Potenziale",
    tipo_id: null,
    indirizzo: "",
    partita_iva: "",
    codice_fiscale: "",
    sdi: "",
    email: "",
  });

  useEffect(() => {
    loadClienti();
  }, []);

  async function loadClienti() {
    const { data } = await supabase
      .from("clienti")
      .select(`
        *, 
        account(nome_cognome),
        tipologie(nome, colore),
        clienti_valore_totale(valore_totale),
        clienti_valore_annuale(valore_annuale)
      `)
      .order("ragione_sociale", { ascending: true });
    setClienti(data || []);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    await supabase.from("clienti").insert(form);
    setForm({
      ragione_sociale: "",
      account_id: null,
      status: "Potenziale",
      tipo_id: null,
      indirizzo: "",
      partita_iva: "",
      codice_fiscale: "",
      sdi: "",
      email: "",
    });
    loadClienti();
  }

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Clienti</h2>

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
          categoria="cliente"
          value={form.tipo_id}
          onChange={(v) => setForm({ ...form, tipo_id: v })}
        />

        <Input
          label="Indirizzo"
          value={form.indirizzo}
          onChange={(e) => setForm({ ...form, indirizzo: e.target.value })}
        />
        <Input
          label="Partita IVA"
          value={form.partita_iva}
          onChange={(e) => setForm({ ...form, partita_iva: e.target.value })}
        />
        <Input
          label="Codice Fiscale"
          value={form.codice_fiscale}
          onChange={(e) => setForm({ ...form, codice_fiscale: e.target.value })}
        />
        <Input
          label="SDI"
          value={form.sdi}
          onChange={(e) => setForm({ ...form, sdi: e.target.value })}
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
          {clienti.map((c) => (
            <tr key={c.id}>
              <td>{c.ragione_sociale}</td>
              <td>{c.account?.nome_cognome}</td>
              <td>{c.status}</td>
              <td>
                {c.tipologie?.nome}
                {c.tipologie?.colore && (
                  <span
                    style={{
                      display: "inline-block",
                      width: "12px",
                      height: "12px",
                      borderRadius: "50%",
                      marginLeft: "8px",
                      background: c.tipologie.colore,
                    }}
                  ></span>
                )}
              </td>
              <td>{c.email}</td>
              <td>{c.clienti_valore_totale?.valore_totale || 0}</td>
              <td>{c.clienti_valore_annuale?.valore_annuale || 0}</td>
            </tr>
          ))}
        </tbody>
      </Table>

      {showNewAccount && (
        <CreaAccountModal
          onCreated={loadClienti}
          onClose={() => setShowNewAccount(false)}
        />
      )}
    </div>
  );
}
