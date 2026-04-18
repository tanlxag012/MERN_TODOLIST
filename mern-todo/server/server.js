const express = require('express');
const cors = require('cors');
const app = express();
require('dotenv').config({ path: '../.env' });
const mongoose = require('mongoose');

require('dotenv').config();
app.use(cors());
app.use(express.json());
app.use('/api/todos', require('./routes/todos'));
app.use('/api/auth', require('./routes/auth'));


mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});



const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
