// src/api.js
const API_BASE = "http://localhost:4000";

// Récupérer les artisans
export const fetchArtisans = async () => {
  const response = await fetch(`${API_BASE}/artisans`);
  return response.json();
};

// Récupérer les clients
export const fetchClients = async () => {
  const response = await fetch(`${API_BASE}/clients`);
  return response.json();
};

// Récupérer les rendez-vous
export const fetchRendezvous = async () => {
  const response = await fetch(`${API_BASE}/rendezvous`);
  return response.json();
};
