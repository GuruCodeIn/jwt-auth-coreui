const express = require('express');
const cors = require('cors');
require('dotenv').config();

const mongoose = require('mongoose');

const authRoutes = require('./routes/auth');

const app = express();

// MONGODB CONNECTION
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log('Mongo Error:', err));

app.use(cors({
  origin: '*',
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/auth', authRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Backend is running' });
});

app.use((err, req, res, next) => {
  console.log("REAL ERROR:", err);
  res.status(500).json({ message: err.message });
});

const PORT = process.env.PORT || 5050;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
