require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

const app = express();

app.use(express.json());
app.use(express.static('public'));

const productosRoutes = require('./routes/productos');
app.use('/productos', productosRoutes);

app.get('/health', (req, res) => {
  res.send('API OK 🚀');
});

const PORT = process.env.PORT || 3000;

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Servidor en puerto ${PORT}`);
    });
  })
  .catch(err => console.error(err));