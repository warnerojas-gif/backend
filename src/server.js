require('dotenv').config();
const connectDB = require('./config/db');
const app = require('./app');

const PORT = process.env.PORT || 4000;

(async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Servidor backend corriendo en puerto ${PORT}`);
    });
  } catch (err) {
    console.error('Error iniciando la aplicación:', err);
    process.exit(1);
  }
})();
