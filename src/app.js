const express = require('express');
const grupoRoutes = require('../src/modules/agendamiento/routes/GrupoRoutes');

const app = express();
const PORT = 4000;

app.use(express.json()); 
app.use(express.urlencoded({ extended: true })); 

app.use('/api/grupo', grupoRoutes);

// Health check
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'Server is running' });
});

app.get('/', (req, res) => {
    res.send('Hello, Geeks!');
});

app.listen(PORT, () => {
    console.log(`Server is listening at http://localhost:${PORT}`);
});