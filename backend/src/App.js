// src/App.js
import React, { useEffect, useState } from "react";
import { fetchArtisans, fetchClients, fetchRendezvous } from "./api";

function App() {
  const [artisans, setArtisans] = useState([]);
  const [clients, setClients] = useState([]);
  const [rdvs, setRdvs] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      setArtisans(await fetchArtisans());
      setClients(await fetchClients());
      setRdvs(await fetchRendezvous());
    };
    loadData();
  }, []);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Liste des artisans</h1>
      <ul>
        {artisans.map(a => (
          <li key={a.id}>{a.nom} - {a.specialite} - {a.ville}</li>
        ))}
      </ul>

      <h1>Liste des clients</h1>
      <ul>
        {clients.map(c => (
          <li key={c.id}>{c.nom} - {c.email}</li>
        ))}
      </ul>

      <h1>Rendez-vous</h1>
      <ul>
        {rdvs.map(r => (
          <li key={r.id}>
            Artisan {r.artisan_id} - Client {r.client_id} - {new Date(r.date_rdv).toLocaleString()}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
