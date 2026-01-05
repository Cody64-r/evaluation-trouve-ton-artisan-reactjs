const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 4000;

app.use(cors());
app.use(bodyParser.json());

// Routes
const artisansRoutes = require('./routes/artisans');
const clientsRoutes = require('./routes/clients');
const rdvRoutes = require('./routes/rendezvous');

app.use('/artisans', artisansRoutes);
app.use('/clients', clientsRoutes);
app.use('/rendezvous', rdvRoutes);

// Route test
app.get('/', (req, res) => {
    res.send('API opérationnelle ✔️');
});

app.listen(PORT, () => {
    console.log(`Serveur lancé sur http://localhost:${PORT}`);
});
