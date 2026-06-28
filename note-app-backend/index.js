require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

const app = express();
const cors = require('cors');
app.use(cors());
// Middleware (JSON verilerini okumak için)
app.use(express.json());

const noteRoutes = require('./routes/noteRoutes');
app.use('/api/notes', noteRoutes);

// MongoDB bağlantısı
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("MongoDB bağlantısı başarılı"))
.catch((err) => console.error("MongoDB bağlantı hatası:", err));

// Test endpoint
app.get('/', (req, res) => {
  res.send('Backend çalışıyor ');
});

// Sunucuyu başlat
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server ${PORT} portunda çalışıyor`);
});
