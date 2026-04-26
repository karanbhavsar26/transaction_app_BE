require('dotenv').config();
const app = require('./app');
const initDB = require('./config/initDb');

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await initDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();