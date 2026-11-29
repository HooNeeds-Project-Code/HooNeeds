require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());

app.get('/api/health', (_req, res) => res.json({ ok: true }));

// TODO: mount routers once each file is built, e.g.
// app.use('/api/auth', require('./routes/auth'));
// app.use('/api/listings', require('./routes/listings'));
// app.use('/api/users', require('./routes/users'));
// app.use('/api/favorites', require('./routes/favorites'));
// app.use('/api/conversations', require('./routes/conversations'));
// app.use('/api/reports', require('./routes/reports'));
// app.use('/api/admin', require('./routes/admin'));

const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGO_URI)
  .then(() => app.listen(PORT, () => console.log(`API on :${PORT}`)))
  .catch((err) => console.error('DB connection failed', err));
