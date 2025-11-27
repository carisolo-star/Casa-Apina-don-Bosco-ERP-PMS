import React, { useState, useEffect } from 'react';
// IMPORT FIX: Ho corretto il percorso di supabase. Assicurati che 'supabase' sia disponibile nell'ambiente globale o che il percorso sia relativo corretto alla tua struttura di progetto.
// In un ambiente di sviluppo tipico, se il tab è in 'src/pages/anagrafiche/tabs/', l'import di supabase è probabilmente un path assoluto o un import semplificato.
// Per questo esempio, assumo che tu abbia un file di configurazione 'supabase.js' facilmente raggiungibile o che 'supabase' sia globale.
// Se l'errore persiste, dovrai correggere questo percorso.
import { supabase } from "supabase"; 
import Table from '../components/Table';
import ColorTag from '../components/ColorTag';
import { PlusIcon, XMarkIcon } from '@heroicons/react/24/solid';
import { Dialog } from '@headlessui/react';

// === Definizione delle Colonne per la Tabella Account ===
const ACCOUNT_COLUMNS = [
  { header: 'Nome e Cognome', accessor: 'nome_cognome', sortable: true, className: 'font-semibold' },
  { header: 'Email', accessor: 'email', sortable: true, className: 'text-gray-600' },
  { header: 'Telefono', accessor: 'telefono', sortable: false, className: 'text-gray-600' },
  { header: 'Azienda Rif.', accessor: 'aziende.ragione_sociale', sortable: true, className: 'text-gray-700' },
  { 
    header: 'Tipologia', 
    accessor: 'tipologie.nome', 
    sortable: true,
    render: (row) => <ColorTag text={row.tipologie?.nome} color={row.tipologie?.colore} isStatus={false} />
  },
  { 
    header: 'Status', 
    accessor: 'status', 
    sortable: true,
    className: 'w-24',
    render: (row) => <ColorTag text={row.status} color={null} isStatus={true} />
  },
];

export default function AccountTab() {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Gestione Side Panel per Modifica/Creazione
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState(null); // Dati per la modifica

  useEffect(() => {
    loadAccounts();
    // Funzione di cleanup per rimuovere l'ascoltatore in caso di smontaggio del componente
    return () => {
        // La logica di Realtime di Supabase andrebbe implementata qui
    };
  }, []);

  // Funzione di Caricamento Dati
  async function loadAccounts() {
    setLoading(true);
    setError(null);
    try {
      // Fetch con JOIN implicita per Tipologie e Azienda di riferimento
      const { data, error } = await supabase
        .from("account")
        .select(`
            *, 
            tipologie(nome, colore), 
            aziende(ragione_sociale)
        `)
        .order("nome_cognome", { ascending: true });

      if (error) throw error;
      setAccounts(data || []);
      
    } catch (e) {
      console.error("Errore nel caricamento degli account:", e);
      setError("Impossibile caricare i dati.");
    } finally {
      setLoading(false);
    }
  }

  // Funzione per aprire il pannello laterale (click su riga o sul bottone Nuovo)
  const handleRowClick = (account) => {
    setSelectedAccount(account);
    setIsPanelOpen(true);
  };
  
  const handleNewClick = () => {
    setSelectedAccount(null); // Resetta per la creazione
    setIsPanelOpen(true);
  };

  // Funzione per l'eliminazione
  const handleDelete = async (account) => {
    if (!window.confirm(`Sei sicuro di voler eliminare l'account ${account.nome_cognome}?`)) return;
    try {
      const { error } = await supabase.from("account").delete().eq("id", account.id);
      if (error) throw error;
      loadAccounts(); // Ricarica la lista
      setIsPanelOpen(false); // Chiude il pannello se era aperto
    } catch (e) {
      console.error("Errore nell'eliminazione:", e);
      alert("Errore durante l'eliminazione dell'account.");
    }
  };

  return (
    <div className="p-4 sm:p-6 space-y-6">
      
      {/* Intestazione e Bottone Nuovo */}
      <div className="flex justify-between items-center pb-4 border-b border-gray-200">
        <h2 className="text-3xl font-extrabold text-gray-800 tracking-tight">Gestione Account</h2>
        <button
          onClick={handleNewClick}
          className="flex items-center bg-blue-600 text-white px-5 py-2.5 rounded-xl text-sm font-medium shadow-lg hover:bg-blue-700 transition transform hover:scale-[1.02]"
        >
          <PlusIcon className="w-5 h-5 mr-2" /> Nuovo Account
        </button>
      </div>

      {/* Stato di Caricamento o Errore */}
      {loading && <div className="text-center py-10 text-lg text-blue-500">Caricamento account...</div>}
      {error && <div className="text-center py-10 text-lg text-red-500 bg-red-50 p-4 rounded-xl">{error}</div>}

      {/* Tabella degli Account */}
      {!loading && !error && (
        <Table
          data={accounts}
          columns={ACCOUNT_COLUMNS}
          onRowClick={handleRowClick}
          onDelete={handleDelete}
        />
      )}

      {/* Side Panel (Simulazione Modifica/Creazione) - Stile Drawer */}
      <Dialog open={isPanelOpen} onClose={() => setIsPanelOpen(false)} className="relative z-50">
        <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
        <div className="fixed inset-0 overflow-hidden">
            <div className="absolute inset-0 overflow-hidden">
                <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
                    <Dialog.Panel className="pointer-events-auto w-screen max-w-md transform transition ease-in-out duration-500 sm:duration-700 translate-x-0">
                        <div className="flex h-full flex-col overflow-y-scroll bg-white shadow-xl">
                            <div className="p-6 bg-blue-600 text-white flex justify-between items-center">
                                <Dialog.Title className="text-xl font-bold">
                                    {selectedAccount ? `Modifica Account: ${selectedAccount.nome_cognome}` : 'Crea Nuovo Account'}
                                </Dialog.Title>
                                <button
                                    type="button"
                                    className="rounded-md text-blue-200 hover:text-white"
                                    onClick={() => setIsPanelOpen(false)}
                                >
                                    <span className="sr-only">Chiudi pannello</span>
                                    <XMarkIcon className="h-6 w-6" aria-hidden="true" />
                                </button>
                            </div>
                            <div className="relative flex-1 p-6">
                                {/* QUI andrà il contenuto del tuo Modulo di Creazione/Modifica. 
                                    Probabilmente richiamerai un componente come <AccountForm data={selectedAccount} onSuccess={loadAccounts} />
                                */}
                                <div className="text-gray-700 space-y-4">
                                    <p>Il pannello di modifica/creazione (stile drawer) è aperto.</p>
                                    <p>Dati selezionati: {selectedAccount ? selectedAccount.nome_cognome : 'Nessuno'}</p>
                                    <p className='font-bold'>INTEGRAZIONE RICHIESTA:</p>
                                    <p className='text-sm'>Qui devi inserire il tuo componente <code>AccountForm.jsx</code> o <code>CreaAccountModal.jsx</code> (rinominato per il drawer) per la modifica e la creazione dei dati.</p>
                                </div>
                            </div>
                        </div>
                    </Dialog.Panel>
                </div>
            </div>
        </div>
      </Dialog>
    </div>
  );
}
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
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
    <div className="anagrafica-container">
      <h2>Clienti</h2>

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
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
          >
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
            categoria="cliente"
          />
        </div>

        <div className="row">
          <label>Indirizzo</label>
          <input
            name="indirizzo"
            value={form.indirizzo}
            onChange={handleChange}
          />
        </div>

        <div className="row">
          <label>Partita IVA</label>
          <input
            name="partita_iva"
            value={form.partita_iva}
            onChange={handleChange}
          />
        </div>

        <div className="row">
          <label>Codice Fiscale</label>
          <input
            name="codice_fiscale"
            value={form.codice_fiscale}
            onChange={handleChange}
          />
        </div>

        <div className="row">
          <label>SDI</label>
          <input
            name="sdi"
            value={form.sdi}
            onChange={handleChange}
          />
        </div>

        <div className="row">
          <label>Email (default da Account)</label>
          <input
            name="email"
            value={form.email}
            onChange={handleChange}
          />
        </div>

        <button type="submit" className="primary-btn">Salva Cliente</button>
      </form>

      <h3>Elenco Clienti</h3>
      <div className="list">
        {clienti.map((c) => (
          <div key={c.id} className="list-item">
            <strong>{c.ragione_sociale}</strong>
            <br />
            <span>{c.account?.nome_cognome}</span>
          </div>
        ))}
      </div>

      {showCreateAccount && (
        <CreaAccountModal
          onClose={() => setShowCreateAccount(false)}
          onCreated={loadClienti}
        />
      )}
    </div>
  );
}
