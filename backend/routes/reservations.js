// ===========================
// RUTAS DE RESERVAS
// ===========================
const express = require('express');
const router = express.Router();
const { body, param } = require('express-validator');
const reservationController = require('../controllers/reservationController');

// Middlewares de validación
const validateReservation = [
    body('name')
        .trim()
        .isLength({ min: 2, max: 100 })
        .withMessage('El nombre debe tener entre 2 y 100 caracteres'),
    body('email')
        .trim()
        .isEmail()
        .withMessage('Email inválido')
        .normalizeEmail(),
    body('phone')
        .trim()
        .matches(/^\d{10,}$/)
        .withMessage('El teléfono debe tener al menos 10 dígitos'),
    body('date')
        .isISO8601()
        .withMessage('La fecha debe ser válida')
        .custom((value) => {
            if (new Date(value) <= new Date()) {
                throw new Error('La fecha debe ser mayor a hoy');
            }
            return true;
        }),
    body('guests')
        .isInt({ min: 1, max: 100 })
        .withMessage('El número de huéspedes debe estar entre 1 y 100'),
    body('message')
        .optional()
        .trim()
        .isLength({ max: 500 })
        .withMessage('El mensaje no puede exceder 500 caracteres')
];

const validateUpdateReservation = [
    body('name')
        .optional()
        .trim()
        .isLength({ min: 2, max: 100 })
        .withMessage('El nombre debe tener entre 2 y 100 caracteres'),
    body('email')
        .optional()
        .trim()
        .isEmail()
        .withMessage('Email inválido')
        .normalizeEmail(),
    body('phone')
        .optional()
        .trim()
        .matches(/^\d{10,}$/)
        .withMessage('El teléfono debe tener al menos 10 dígitos'),
    body('date')
        .optional()
        .isISO8601()
        .withMessage('La fecha debe ser válida'),
    body('guests')
        .optional()
        .isInt({ min: 1, max: 100 })
        .withMessage('El número de huéspedes debe estar entre 1 y 100'),
    body('status')
        .optional()
        .isIn(['pending', 'confirmed', 'cancelled'])
        .withMessage('El estado debe ser pending, confirmed o cancelled')
];

const validateId = [
    param('id')
        .isMongoId()
        .withMessage('ID inválido')
];

// ===========================
// RUTAS
// ===========================

// GET - Obtener todas las reservas
router.get('/', reservationController.getAllReservations);

// GET - Obtener estadísticas
router.get('/stats/overview', reservationController.getReservationStats);

// GET - Obtener una reserva por ID
router.get('/:id', validateId, reservationController.getReservationById);

// POST - Crear una nueva reserva
router.post('/', validateReservation, reservationController.createReservation);

// PUT - Actualizar una reserva
router.put('/:id', validateId, validateUpdateReservation, reservationController.updateReservation);

// DELETE - Eliminar una reserva
router.delete('/:id', validateId, reservationController.deleteReservation);

module.exports = router;
