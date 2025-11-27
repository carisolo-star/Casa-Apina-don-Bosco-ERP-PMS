import React, { useState } from 'react';
import AccountTab from './tabs/AccountTab';
import ClientiTab from './tabs/ClientiTab';
import FornitoriTab from './tabs/FornitoriTab';

export default function Anagrafiche() {
  const [tab, setTab] = useState('account');

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Anagrafiche</h1>

      <div className="flex space-x-2 mb-6">
        <button onClick={() => setTab('account')} className={`px-4 py-2 rounded ${tab==='account'?'bg-blue-500 text-white':'bg-gray-200'}`}>Account</button>
        <button onClick={() => setTab('clienti')} className={`px-4 py-2 rounded ${tab==='clienti'?'bg-blue-500 text-white':'bg-gray-200'}`}>Clienti</button>
        <button onClick={() => setTab('fornitori')} className={`px-4 py-2 rounded ${tab==='fornitori'?'bg-blue-500 text-white':'bg-gray-200'}`}>Fornitori</button>
      </div>

      <div>
        {tab === 'account' && <AccountTab />}
        {tab === 'clienti' && <ClientiTab />}
        {tab === 'fornitori' && <FornitoriTab />}
      </div>
    </div>
  );
}
