const mongoose = require('mongoose');
require('dotenv').config();

mongoose.connect(`${process.env.DBURL}/${process.env.DBNAME}`)
  .then(() => {
    console.log(`Connected to MongoDB: ${process.env.DBNAME}`);
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err.message);
  });
