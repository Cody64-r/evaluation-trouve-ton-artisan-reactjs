const express = require('express');
const router = express.Router();
const { rendezvous } = require('../data/mockData');

// Récupérer tous les rendez-vous
router.get('/', (req, res) => {
    res.json(rendezvous);
});

// Ajouter un rendez-vous
router.post('/', (req, res) => {
    const { artisan_id, client_id, date_rdv } = req.body;
    const newRdv = {
        id: rendezvous.length + 1,
        artisan_id,
        client_id,
        date_rdv
    };
    rendezvous.push(newRdv);
    res.status(201).json(newRdv);
});

module.exports = router;
