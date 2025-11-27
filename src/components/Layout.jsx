import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./Layout.css"; // assicurati che il nome sia corretto

export default function Layout({ children }) {
  const location = useLocation();

  return (
    <div className="layout">
      <div className="sidebar">
        <Link to="/" className={location.pathname === "/" ? "active" : ""}>Dashboard</Link>
        <Link to="/agenda">Agenda</Link>
        <Link to="/anagrafiche">Anagrafiche</Link>
        <Link to="/prenotazioni">Prenotazioni</Link>
        <Link to="/booking">Booking</Link>
        <Link to="/gestione-prenotazioni">Gestione Prenotazioni</Link>
        <Link to="/camere">Camere</Link>
        <Link to="/listini">Listini</Link>
        <Link to="/preventivatore">Preventivatore</Link>
        <Link to="/housekeeping">Housekeeping</Link>
        <Link to="/ristorante">Ristorante</Link>
        <Link to="/magazzino">Magazzino</Link>
        <Link to="/personale">Personale</Link>
        <Link to="/costi">Costi</Link>
        <Link to="/cash-flow">Cash Flow</Link>
        <Link to="/project-management">Project Management</Link>
        <Link to="/comunicazione">Comunicazione</Link>
        <Link to="/meeting">Meetings</Link>
        <Link to="/analisi">Analisi</Link>
        <Link to="/budgeting">Budgeting</Link>
      </div>
      <div className="content">
        {children}
      </div>
    </div>
  );
}
