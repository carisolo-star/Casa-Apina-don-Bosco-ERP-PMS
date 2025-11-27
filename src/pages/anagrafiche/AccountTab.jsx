import React, { useState, useEffect, Fragment } from "react";
import { supabase } from "../../supabase";
import { Dialog, Transition, Menu } from "@headlessui/react";
import { PlusIcon, PencilIcon } from "@heroicons/react/24/solid";

export default function AccountTab() {
  const [accounts, setAccounts] = useState([]);
  const [tipologie, setTipologie] = useState([]);
  const [aziende, setAziende] = useState([]);
  const [search, setSearch] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const [form, setForm] = useState({
    nome_cognome: "",
    telefono: "",
    email: "",
    status: "Potenziale",
    tipo_id: null,
    azienda_id: null,
    cliente_id: null,
    fornitore_id: null,
  });

  useEffect(() => {
    loadAccounts();
    loadTipologie();
    loadAziende();
  }, []);

  async function loadAccounts() {
    const { data } = await supabase
      .from("account")
      .select(
        "*, tipologie(nome,colore), aziende(ragione_sociale), clienti(ragione_sociale), fornitori(ragione_sociale)"
      )
      .order("nome_cognome");
    setAccounts(data || []);
  }

  async function loadTipologie() {
    const { data } = await supabase
      .from("tipologie")
      .select("*")
      .eq("categoria", "account")
      .order("nome");
    setTipologie(data || []);
  }

  async function loadAziende() {
    const { data } = await supabase.from("aziende").select("*").order("ragione_sociale");
    setAziende(data || []);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    await supabase.from("account").insert(form);
    setForm({
      nome_cognome: "",
      telefono: "",
      email: "",
      status: "Potenziale",
      tipo_id: null,
      azienda_id: null,
      cliente_id: null,
      fornitore_id: null,
    });
    setIsOpen(false);
    loadAccounts();
  }

  const filteredAccounts = accounts.filter((a) =>
    a.nome_cognome.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6">
      {/* Header e Nuovo Account */}
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-gray-800">Account</h2>
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          <PlusIcon className="w-5 h-5 mr-2" /> Nuovo Account
        </button>
      </div>

      {/* Ricerca */}
      <input
        placeholder="Cerca per nome..."
        className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Lista Account stile Notion */}
      <div className="grid gap-4">
        {filteredAccounts.map((a) => (
          <div
            key={a.id}
            className="bg-white rounded-xl shadow p-5 flex flex-col md:flex-row md:items-center justify-between hover:shadow-xl transition"
          >
            <div className="flex-1 space-y-1">
              <div className="text-lg font-semibold text-gray-800">{a.nome_cognome}</div>
              <div className="text-sm text-gray-500">{a.telefono}</div>
              <div className="text-sm text-gray-500">{a.email}</div>
              <div className="flex space-x-2 mt-2">
                <span
                  className="px-2 py-1 rounded-full text-xs font-semibold text-white"
                  style={{ backgroundColor: a.tipologie?.colore || "#6B7280" }}
                >
                  {a.tipologie?.nome || "Nessuna tipologia"}
                </span>
                <span className="px-2 py-1 rounded-full text-xs bg-gray-200 text-gray-800">
                  {a.status}
                </span>
              </div>
            </div>

            <div className="flex flex-col md:flex-row md:items-center space-y-2 md:space-y-0 md:space-x-3 mt-4 md:mt-0">
              <span className="text-sm text-gray-700">
                Azienda: {a.aziende?.ragione_sociale || "-"}
              </span>
              <span className="text-sm text-gray-700">
                Cliente: {a.clienti?.ragione_sociale || "-"}
              </span>
              <span className="text-sm text-gray-700">
                Fornitore: {a.fornitori?.ragione_sociale || "-"}
              </span>
              <button className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded flex items-center">
                <PlusIcon className="w-4 h-4 mr-1" /> Associa
              </button>
            </div>
          </div>
        ))}
        {filteredAccounts.length === 0 && (
          <div className="text-center text-gray-400 py-10">Nessun account trovato</div>
        )}
      </div>

      {/* Modal Form */}
      <Transition appear show={isOpen} as={Fragment}>
        <Dialog as="div" className="relative z-10" onClose={() => setIsOpen(false)}>
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black bg-opacity-25" />
          </Transition.Child>

          <div className="fixed inset-0 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4 text-center">
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
              >
                <Dialog.Panel className="w-full max-w-lg transform overflow-hidden rounded-2xl bg-white p-6 text-left shadow-xl transition-all">
                  <Dialog.Title className="text-xl font-bold text-gray-900">
                    Nuovo Account
                  </Dialog.Title>

                  <form className="mt-4 space-y-4" onSubmit={handleSubmit}>
                    <input
                      className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                      placeholder="Nome e Cognome"
                      value={form.nome_cognome}
                      onChange={(e) => setForm({ ...form, nome_cognome: e.target.value })}
                    />
                    <input
                      className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                      placeholder="Telefono"
                      value={form.telefono}
                      onChange={(e) => setForm({ ...form, telefono: e.target.value })}
                    />
                    <input
                      className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                      placeholder="Email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />

                    <select
                      value={form.status}
                      onChange={(e) => setForm({ ...form, status: e.target.value })}
                      className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    >
                      <option>Potenziale</option>
                      <option>Attivo</option>
                      <option>Chiuso</option>
                    </select>

                    {/* Tipologia */}
                    <div className="flex space-x-2 items-center">
                      <select
                        value={form.tipo_id || ""}
                        onChange={(e) => setForm({ ...form, tipo_id: Number(e.target.value) })}
                        className="flex-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                      >
                        <option value="">Seleziona Tipologia</option>
                        {tipologie.map((t) => (
                          <option key={t.id} value={t.id}>
                            {t.nome}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        className="bg-green-500 hover:bg-green-600 text-white px-3 py-2 rounded"
                        onClick={() => alert("Apri modal nuova tipologia")}
                      >
                        + Nuova
                      </button>
                    </div>

                    {/* Azienda */}
                    <div className="flex space-x-2 items-center">
                      <select
                        value={form.azienda_id || ""}
                        onChange={(e) =>
                          setForm({ ...form, azienda_id: Number(e.target.value) })
                        }
                        className="flex-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                      >
                        <option value="">Seleziona Azienda/Cliente/Fornitore</option>
                        {aziende.map((a) => (
                          <option key={a.id} value={a.id}>
                            {a.ragione_sociale}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        className="bg-green-500 hover:bg-green-600 text-white px-3 py-2 rounded"
                        onClick={() => alert("Apri modal nuovo Cliente/Fornitore")}
                      >
                        + Nuova
                      </button>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold"
                    >
                      Salva Account
                    </button>
                  </form>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>
    </div>
  );
}
