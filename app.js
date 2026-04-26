const express = require('express');
const cors = require('cors');

const transactionRoutes = require('./routes/transaction.routes');
const errorMiddleware = require('./middlewares/error.middleware');

const app = express();
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000', 
  methods: ['GET', 'POST'],
  credentials: true,
}));

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.use(express.json());

app.use('/transactions', transactionRoutes);

app.use(errorMiddleware);

module.exports = app;