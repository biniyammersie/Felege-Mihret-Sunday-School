import 'dotenv/config';
import app from './app.js';
import { connectDatabase } from './config/db.js';

const PORT = Number(process.env.PORT) || 5000;

const startServer = async () => {
  await connectDatabase();

  app.listen(PORT, () => {
    console.log(`Felege Mihret backend running on http://localhost:${PORT}`);
  });
};

startServer();
