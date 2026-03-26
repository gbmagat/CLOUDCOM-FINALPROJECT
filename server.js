<<<<<<< HEAD
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', require('./routes/auth'));
app.use('/api/players', require('./routes/players'));
app.use('/api/monsters', require('./routes/monsters'));
app.use('/api/catches', require('./routes/catches'));
app.use('/api/leaderboard', require('./routes/leaderboard'));

app.get('/', (req, res) => {
  res.send('HAU Monsters backend is running');
});

app.listen(process.env.PORT || 3000, '0.0.0.0', () => {
  console.log(`Server running on port ${process.env.PORT || 3000}`);
=======
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', require('./routes/auth'));
app.use('/api/players', require('./routes/players'));
app.use('/api/monsters', require('./routes/monsters'));
app.use('/api/catches', require('./routes/catches'));
app.use('/api/leaderboard', require('./routes/leaderboard'));

app.get('/', (req, res) => {
  res.send('HAU Monsters backend is running');
});

app.listen(process.env.PORT || 3000, '0.0.0.0', () => {
  console.log(`Server running on port ${process.env.PORT || 3000}`);
>>>>>>> bfd117e3b97b86104a653247896b27b8959ec4bc
});