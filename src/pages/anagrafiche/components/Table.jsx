import React, { useState, useMemo } from 'react';
import { ChevronDownIcon, ChevronUpIcon, MagnifyingGlassIcon } from '@heroicons/react/24/solid';
import ColorTag from './ColorTag'; // Assumendo sia nella stessa cartella

/**
 * Componente Tabella Generico per visualizzare e manipolare i dati (stile Notion).
 * @param {object} props
 * @param {Array<object>} props.data - Array di oggetti da visualizzare.
 * @param {Array<object>} props.columns - Definizione delle colonne.
 * @param {function} props.onRowClick - Funzione chiamata al click su una riga per aprire il pannello di modifica.
 * @param {function} props.onDelete - Funzione per l'eliminazione.
 */
export default function Table({ data, columns, onRowClick, onDelete }) {
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });
  const [search, setSearch] = useState('');

  // 1. Logica di Ordinamento e Filtro
  const sortedAndFilteredData = useMemo(() => {
    // --- FIX: Garantisce che data sia un array prima dell'uso ---
    const dataArray = Array.isArray(data) ? data : [];
    let sortableItems = [...dataArray];

    // FILTRO
    if (search) {
      sortableItems = sortableItems.filter(item =>
        columns.some(col => {
          const value = col.accessor.split('.').reduce((o, i) => (o ? o[i] : null), item);
          // Aggiungi un controllo su value per evitare di chiamare toLowerCase su null/undefined
          return String(value || '').toLowerCase().includes(search.toLowerCase());
        })
      );
    }

    // ORDINAMENTO
    if (sortConfig.key !== null) {
      sortableItems.sort((a, b) => {
        // Funzione per accedere a proprietà annidate (es. 'tipologie.nome')
        const getProp = (obj, key) => key.split('.').reduce((o, i) => (o ? o[i] : null), obj);

        const aValue = getProp(a, sortConfig.key);
        const bValue = getProp(b, sortConfig.key);

        // Gestione valori nulli/indefiniti durante l'ordinamento
        const isANull = aValue === null || aValue === undefined;
        const isBNull = bValue === null || bValue === undefined;

        if (isANull && isBNull) return 0;
        if (isANull) return sortConfig.direction === 'ascending' ? 1 : -1;
        if (isBNull) return sortConfig.direction === 'ascending' ? -1 : 1;
        
        // Trattamento specifico per le stringhe
        if (typeof aValue === 'string') {
          return aValue.localeCompare(bValue) * (sortConfig.direction === 'ascending' ? 1 : -1);
        }
        
        // Trattamento generico (numeri, date)
        if (aValue < bValue) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (aValue > bValue) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
    }

    return sortableItems;
  }, [data, sortConfig, search, columns]);

  // 2. Funzione per cambiare l'ordinamento
  const requestSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  // 3. Funzione per mostrare l'icona di ordinamento
  const getSortIcon = (key) => {
    if (sortConfig.key !== key) return null;
    if (sortConfig.direction === 'ascending') return <ChevronUpIcon className="w-4 h-4 ml-1" />;
    return <ChevronDownIcon className="w-4 h-4 ml-1" />;
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-4">
      
      {/* Search Input */}
      <div className="relative mb-4">
        <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          placeholder="Filtra i risultati..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border border-gray-200 rounded-lg px-4 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 pl-10 transition duration-150"
        />
      </div>

      {/* Tabella */}
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          
          {/* Intestazione */}
          <thead className="bg-gray-50">
            <tr>
              {columns.map((col) => (
                <th
                  key={col.accessor}
                  onClick={() => col.sortable && requestSort(col.accessor)}
                  className={`
                    px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider 
                    ${col.sortable ? 'cursor-pointer hover:bg-gray-100 transition duration-150' : ''}
                    ${col.className || ''}
                  `}
                >
                  <div className="flex items-center">
                    {col.header}
                    {col.sortable && getSortIcon(col.accessor)}
                  </div>
                </th>
              ))}
              {/* Colonna Azioni */}
              <th className="px-6 py-3 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider w-16">Azioni</th>
            </tr>
          </thead>

          {/* Corpo della Tabella */}
          <tbody className="bg-white divide-y divide-gray-200">
            {/* FIX: Controlla che sortedAndFilteredData sia un array prima di chiamare .length */}
            {!Array.isArray(sortedAndFilteredData) || sortedAndFilteredData.length === 0 ? (
              <tr>
                <td colSpan={columns.length + 1} className="px-6 py-4 text-center text-gray-500">
                  Nessun risultato trovato.
                </td>
              </tr>
            ) : (
              sortedAndFilteredData.map((row, index) => (
                <tr
                  key={row.id || index}
                  onClick={() => onRowClick(row)}
                  className="hover:bg-blue-50 transition duration-150 cursor-pointer"
                >
                  {columns.map((col) => {
                    // Accedi ai dati annidati
                    const value = col.accessor.split('.').reduce((o, i) => (o ? o[i] : null), row);

                    return (
                      <td 
                        key={col.accessor} 
                        className={`px-6 py-4 whitespace-nowrap text-sm text-gray-900 ${col.className || ''}`}
                      >
                        {/* Renderer personalizzato per Tag, Stato, etc. */}
                        {/* FIX: Assicurati che se col.render restituisce un oggetto React, sia gestito. Altrimenti, rendi la stringa 'N.D.' */}
                        {col.render ? col.render(row) : (value !== null && value !== undefined ? value : 'N.D.')}
                      </td>
                    );
                  })}

                  {/* Cella Azioni */}
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button 
                        onClick={(e) => { e.stopPropagation(); onDelete(row); }}
                        className="text-red-600 hover:text-red-900 ml-4 p-1 hover:bg-red-50 rounded transition"
                        title="Elimina"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}