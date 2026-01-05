const express = require('express');
const router = express.Router();
const { artisans } = require('../data/mockData');

// Récupérer tous les artisans
router.get('/', (req, res) => {
    res.json(artisans);
});

// Ajouter un artisan
router.post('/', (req, res) => {
    const { nom, specialite, ville } = req.body;
    const newArtisan = {
        id: artisans.length + 1,
        nom,
        specialite,
        ville
    };
    artisans.push(newArtisan);
    res.status(201).json(newArtisan);
});

module.exports = router;
