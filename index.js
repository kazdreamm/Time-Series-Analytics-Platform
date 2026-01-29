const express = require('express');
const mongoose = require('mongoose');
const Measurement = require('./models/Measurement'); // импорт модели

const app = express();
app.use(express.json()); // для парсинга JSON в запросах

// Подключение к MongoDB
mongoose.connect('mongodb://localhost/time_series')


.then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

// Запуск сервера
app.listen(3000, () => console.log('Server running on port 3000'));

app.get('/api/measurements', async (req, res) => {
  const { field, start_date, end_date } = req.query;

  try {
    const data = await Measurement.find({
      timestamp: { $gte: new Date(start_date), $lte: new Date(end_date) },
      [field]: { $exists: true } // фильтрация по полю
    });
    res.json(data); // отправка данных на фронтенд
  } catch (err) {
    res.status(500).send('Error fetching data');
  }
});

const calculateStats = (data, field) => {
  const values = data.map(item => item[field]);
  const avg = values.reduce((a, b) => a + b, 0) / values.length;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const stdDev = Math.sqrt(values.reduce((acc, val) => acc + Math.pow(val - avg, 2), 0) / values.length);
  return { avg, min, max, stdDev };
};

app.get('/api/measurements/metrics', async (req, res) => {
  const { field } = req.query;

  try {
    const data = await Measurement.find({ [field]: { $exists: true } });
    const stats = calculateStats(data, field);
    res.json(stats); // отправка метрик
  } catch (err) {
    res.status(500).send('Error fetching metrics');
  }
});
