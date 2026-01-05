import React, { useEffect, useState } from "react";
import "./App.css"; // Import du CSS

function App() {
  // États pour les listes
  const [artisans, setArtisans] = useState([]);
  const [clients, setClients] = useState([]);
  const [rdvs, setRdvs] = useState([]);

  // Formulaire artisan
  const [nom, setNom] = useState("");
  const [specialite, setSpecialite] = useState("");
  const [ville, setVille] = useState("");

  // Formulaire rendez-vous
  const [artisanId, setArtisanId] = useState("");
  const [clientId, setClientId] = useState("");
  const [dateRdv, setDateRdv] = useState("");

  // Chargement initial des données
  useEffect(() => {
    fetchArtisans();
    fetchClients();
    fetchRdvs();
  }, []);

  const fetchArtisans = async () => {
    const res = await fetch("http://localhost:4000/artisans");
    setArtisans(await res.json());
  };

  const fetchClients = async () => {
    const res = await fetch("http://localhost:4000/clients");
    setClients(await res.json());
  };

  const fetchRdvs = async () => {
    const res = await fetch("http://localhost:4000/rendezvous");
    setRdvs(await res.json());
  };

  // Ajouter un artisan
  const handleAddArtisan = async (e) => {
    e.preventDefault();
    await fetch("http://localhost:4000/artisans", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nom, specialite, ville })
    });
    setNom(""); setSpecialite(""); setVille("");
    fetchArtisans();
  };

  // Ajouter un rendez-vous
  const handleAddRdv = async (e) => {
    e.preventDefault();
    await fetch("http://localhost:4000/rendezvous", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        artisan_id: parseInt(artisanId),
        client_id: parseInt(clientId),
        date_rdv: dateRdv
      })
    });
    setArtisanId(""); setClientId(""); setDateRdv("");
    fetchRdvs();
  };

  return (
    <div className="container">
      <h1>Trouve ton artisan</h1>

      {/* Formulaire Artisan */}
      <h2>Ajouter un artisan</h2>
      <form onSubmit={handleAddArtisan}>
        <input
          type="text"
          placeholder="Nom"
          value={nom}
          onChange={e => setNom(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Spécialité"
          value={specialite}
          onChange={e => setSpecialite(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Ville"
          value={ville}
          onChange={e => setVille(e.target.value)}
          required
        />
        <button type="submit">Ajouter</button>
      </form>

      {/* Formulaire Rendez-vous */}
      <h2>Ajouter un rendez-vous</h2>
      <form onSubmit={handleAddRdv}>
        <select value={artisanId} onChange={e => setArtisanId(e.target.value)} required>
          <option value="">Sélectionner un artisan</option>
          {artisans.map(a => <option key={a.id} value={a.id}>{a.nom} – {a.specialite}</option>)}
        </select>
        <select value={clientId} onChange={e => setClientId(e.target.value)} required>
          <option value="">Sélectionner un client</option>
          {clients.map(c => <option key={c.id} value={c.id}>{c.nom}</option>)}
        </select>
        <input
          type="datetime-local"
          value={dateRdv}
          onChange={e => setDateRdv(e.target.value)}
          required
        />
        <button type="submit">Ajouter</button>
      </form>

      {/* Cartes des artisans */}
      <h2>Liste des artisans</h2>
      <div className="cards">
        {artisans.map(a => (
          <div className="card" key={a.id}>
            <h3>{a.nom}</h3>
            <p>Spécialité : {a.specialite}</p>
            <p>Ville : {a.ville}</p>
          </div>
        ))}
      </div>

      {/* Cartes des clients */}
      <h2>Liste des clients</h2>
      <div className="cards">
        {clients.map(c => (
          <div className="card" key={c.id}>
            <h3>{c.nom}</h3>
            <p>Email : {c.email}</p>
          </div>
        ))}
      </div>

      {/* Cartes des rendez-vous */}
      <h2>Rendez-vous</h2>
      <div className="cards">
        {rdvs.map(r => (
          <div className="card" key={r.id}>
            <p>Artisan #{r.artisan_id}</p>
            <p>Client #{r.client_id}</p>
            <p>Date : {new Date(r.date_rdv).toLocaleString()}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
