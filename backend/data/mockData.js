const artisans = [
  { id: 1, nom: "Dupont", specialite: "Plombier", ville: "Paris" },
  { id: 2, nom: "Martin", specialite: "Électricien", ville: "Lyon" }
];

const clients = [
  { id: 1, nom: "Alice", email: "alice@example.com" },
  { id: 2, nom: "Bob", email: "bob@example.com" }
];

const rendezvous = [
  { id: 1, artisan_id: 1, client_id: 1, date_rdv: "2025-12-15T10:00:00" },
  { id: 2, artisan_id: 2, client_id: 2, date_rdv: "2025-12-16T14:30:00" }
];

module.exports = { artisans, clients, rendezvous };
