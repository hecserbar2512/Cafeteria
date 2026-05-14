// ===========================
// SERVIDOR PRINCIPAL
// ===========================
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const connectDB = require('./config/db');
const reservationRoutes = require('./routes/reservations');

// Crear aplicación Express
const app = express();

// Conectar a la base de datos
connectDB();

// ===========================
// MIDDLEWARES
// ===========================

// Body parser
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// Logging
app.use(morgan('combined'));

// CORS configurado
const corsOptions = {
    origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
    credentials: true,
    optionsSuccessStatus: 200,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
};

app.use(cors(corsOptions));

// Headers de seguridad
app.use((req, res, next) => {
    res.header('X-Content-Type-Options', 'nosniff');
    res.header('X-Frame-Options', 'DENY');
    res.header('X-XSS-Protection', '1; mode=block');
    next();
});

// ===========================
// RUTAS
// ===========================

// Health check
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'OK',
        message: 'Servidor funcionando correctamente',
        timestamp: new Date().toISOString()
    });
});

// API Routes
app.use('/api/reservations', reservationRoutes);

// Ruta raíz
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Bienvenido a Cafetería Premium API',
        version: '1.0.0',
        endpoints: {
            reservations: '/api/reservations',
            health: '/health'
        }
    });
});

// ===========================
// ERROR HANDLING
// ===========================

// Manejo de rutas no encontradas
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Ruta no encontrada',
        path: req.originalUrl
    });
});

// Manejo de errores global
app.use((err, req, res, next) => {
    console.error('Error:', err);

    const statusCode = err.statusCode || 500;
    const message = err.message || 'Error interno del servidor';

    res.status(statusCode).json({
        success: false,
        message,
        ...(process.env.NODE_ENV === 'development' && { error: err.stack })
    });
});

// ===========================
// SERVIDOR
// ===========================

const PORT = process.env.PORT || 5000;
const NODE_ENV = process.env.NODE_ENV || 'development';

const server = app.listen(PORT, () => {
    console.log(`
    ╔════════════════════════════════════════╗
    ║   🍵 CAFETERÍA PREMIUM API 🍵        ║
    ╚════════════════════════════════════════╝
    
    ✨ Servidor iniciado exitosamente
    🌍 URL: http://localhost:${PORT}
    ⚙️  Ambiente: ${NODE_ENV}
    📊 Base de datos: MongoDB
    
    📍 Endpoints principales:
    - GET  /api/reservations
    - POST /api/reservations
    - GET  /api/reservations/:id
    - PUT  /api/reservations/:id
    - DELETE /api/reservations/:id
    
    ════════════════════════════════════════
    `);
});

// Manejo de errores no capturados
process.on('unhandledRejection', (err) => {
    console.error('❌ Unhandled Rejection:', err);
    server.close(() => process.exit(1));
});

process.on('uncaughtException', (err) => {
    console.error('❌ Uncaught Exception:', err);
    server.close(() => process.exit(1));
});

module.exports = app;
