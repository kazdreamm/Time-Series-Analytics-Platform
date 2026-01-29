const mongoose = require('mongoose');
const Measurement = require('./models/Measurement'); // Модель для коллекции "measurements"

mongoose.connect('mongodb://localhost/time_series')

.then(() => {
  console.log('Connected to MongoDB');

  // Пример данных для вставки
  const sampleData = [
    {
      timestamp: new Date('2025-01-01T12:00:00Z'),
      field1: 22.5,
      field2: 60,
      field3: 400
    },
    {
      timestamp: new Date('2025-01-02T12:00:00Z'),
      field1: 23.1,
      field2: 62,
      field3: 420
    },
    // Добавьте больше данных, если нужно
  ];

  // Вставка данных в MongoDB
  Measurement.insertMany(sampleData)
    .then(() => {
      console.log('Data inserted successfully');
      mongoose.disconnect();
    })
    .catch(err => {
      console.error('Error inserting data:', err);
      mongoose.disconnect();
    });
})
.catch(err => {
  console.error('Error connecting to MongoDB:', err);
});
