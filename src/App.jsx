import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Layout from "./components/Layout";

import Dashboard from "./pages/Dashboard";
import Agenda from "./pages/Agenda";
import Anagrafiche from "./pages/anagrafiche/Anagrafiche";
import Prenotazioni from "./pages/Prenotazioni";
import Booking from "./pages/Booking";
import GestionePrenotazioni from "./pages/GestionePrenotazioni";
import Camere from "./pages/Camere";
import Listini from "./pages/Listini";
import Preventivatore from "./pages/Preventivatore";
import Housekeeping from "./pages/Housekeeping";
import Ristorante from "./pages/Ristorante";
import Magazzino from "./pages/Magazzino";
import Personale from "./pages/Personale";
import Costi from "./pages/Costi";
import CashFlow from "./pages/CashFlow";
import ProjectManagement from "./pages/ProjectManagement";
import Comunicazione from "./pages/Comunicazione";
import Meeting from "./pages/Meeting";       // ⚠️ nome giusto
import Analisi from "./pages/Analisi";
import Budgeting from "./pages/Budgeting";

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/agenda" element={<Agenda />} />
          <Route path="/anagrafiche" element={<Anagrafiche />} />
          <Route path="/prenotazioni" element={<Prenotazioni />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/gestione-prenotazioni" element={<GestionePrenotazioni />} />
          <Route path="/camere" element={<Camere />} />
          <Route path="/listini" element={<Listini />} />
          <Route path="/preventivatore" element={<Preventivatore />} />
          <Route path="/housekeeping" element={<Housekeeping />} />
          <Route path="/ristorante" element={<Ristorante />} />
          <Route path="/magazzino" element={<Magazzino />} />
          <Route path="/personale" element={<Personale />} />
          <Route path="/costi" element={<Costi />} />
          <Route path="/cashflow" element={<CashFlow />} />
          <Route path="/projectmanagement" element={<ProjectManagement />} />
          <Route path="/comunicazione" element={<Comunicazione />} />
          <Route path="/meeting" element={<Meeting />} />   {/* ⚠️ nome giusto */}
          <Route path="/analisi" element={<Analisi />} />
          <Route path="/budgeting" element={<Budgeting />} />
        </Routes>
      </Layout>
    </Router>
  );
}
