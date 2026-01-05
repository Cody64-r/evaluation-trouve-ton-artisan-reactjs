const express = require('express');
const router = express.Router();
const { clients } = require('../data/mockData');

// Récupérer tous les clients
router.get('/', (req, res) => {
    res.json(clients);
});

// Ajouter un client
router.post('/', (req, res) => {
    const { nom, email } = req.body;
    const newClient = {
        id: clients.length + 1,
        nom,
        email
    };
    clients.push(newClient);
    res.status(201).json(newClient);
});

module.exports = router;
