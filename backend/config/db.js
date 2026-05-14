// ===========================
// CONFIGURACIÓN BASE DE DATOS
// ===========================
const mongoose = require('mongoose');

/**
 * Conectar a la base de datos MongoDB
 * @returns {Promise} - Promesa de conexión
 */
const connectDB = async () => {
    try {
        const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/cafeteria-premium';
        
        const connection = await mongoose.connect(mongoURI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });

        console.log(`✅ MongoDB conectado exitosamente`);
        console.log(`📍 Host: ${connection.connection.host}`);
        console.log(`🗄️  Base de datos: ${connection.connection.name}`);
        
        return connection;
    } catch (error) {
        console.error(`❌ Error conectando a MongoDB:`, error.message);
        process.exit(1);
    }
};

module.exports = connectDB;
