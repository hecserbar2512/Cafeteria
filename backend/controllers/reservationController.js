// ===========================
// CONTROLADOR DE RESERVAS
// ===========================
const Reservation = require('../models/Reservation');
const { validationResult } = require('express-validator');

/**
 * Obtener todas las reservas
 * GET /api/reservations
 */
exports.getAllReservations = async (req, res) => {
    try {
        const { status, sortBy = '-createdAt', limit = 100, page = 1 } = req.query;

        const query = {};
        if (status) {
            query.status = status;
        }

        const skip = (page - 1) * limit;

        const reservations = await Reservation.find(query)
            .sort(sortBy)
            .limit(parseInt(limit))
            .skip(skip);

        const total = await Reservation.countDocuments(query);

        res.status(200).json({
            success: true,
            count: reservations.length,
            total,
            page: parseInt(page),
            pages: Math.ceil(total / limit),
            data: reservations
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al obtener reservas',
            error: error.message
        });
    }
};

/**
 * Obtener una reserva por ID
 * GET /api/reservations/:id
 */
exports.getReservationById = async (req, res) => {
    try {
        const reservation = await Reservation.findById(req.params.id);

        if (!reservation) {
            return res.status(404).json({
                success: false,
                message: 'Reserva no encontrada'
            });
        }

        res.status(200).json({
            success: true,
            data: reservation
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al obtener la reserva',
            error: error.message
        });
    }
};

/**
 * Crear una nueva reserva
 * POST /api/reservations
 */
exports.createReservation = async (req, res) => {
    try {
        // Validar errores de validación
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                message: 'Errores de validación',
                errors: errors.array()
            });
        }

        const { name, email, phone, date, guests, message } = req.body;

        // Crear nueva reserva
        const reservation = new Reservation({
            name,
            email,
            phone,
            date,
            guests,
            message,
            status: 'pending'
        });

        // Guardar en la base de datos
        const savedReservation = await reservation.save();

        // Aquí puedes agregar lógica para enviar email de confirmación
        // await sendConfirmationEmail(savedReservation);

        res.status(201).json({
            success: true,
            message: 'Reserva creada exitosamente',
            data: savedReservation
        });
    } catch (error) {
        // Manejo de errores de validación de Mongoose
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map(err => err.message);
            return res.status(400).json({
                success: false,
                message: 'Error de validación',
                errors: messages
            });
        }

        res.status(500).json({
            success: false,
            message: 'Error al crear la reserva',
            error: error.message
        });
    }
};

/**
 * Actualizar una reserva
 * PUT /api/reservations/:id
 */
exports.updateReservation = async (req, res) => {
    try {
        const { name, email, phone, date, guests, message, status } = req.body;

        // Validar que al menos un campo sea proporcionado
        if (!name && !email && !phone && !date && !guests && !message && !status) {
            return res.status(400).json({
                success: false,
                message: 'Proporciona al menos un campo para actualizar'
            });
        }

        const updateData = {};
        if (name) updateData.name = name;
        if (email) updateData.email = email;
        if (phone) updateData.phone = phone;
        if (date) updateData.date = date;
        if (guests) updateData.guests = guests;
        if (message !== undefined) updateData.message = message;
        if (status) updateData.status = status;

        const reservation = await Reservation.findByIdAndUpdate(
            req.params.id,
            updateData,
            { new: true, runValidators: true }
        );

        if (!reservation) {
            return res.status(404).json({
                success: false,
                message: 'Reserva no encontrada'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Reserva actualizada exitosamente',
            data: reservation
        });
    } catch (error) {
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map(err => err.message);
            return res.status(400).json({
                success: false,
                message: 'Error de validación',
                errors: messages
            });
        }

        res.status(500).json({
            success: false,
            message: 'Error al actualizar la reserva',
            error: error.message
        });
    }
};

/**
 * Eliminar una reserva
 * DELETE /api/reservations/:id
 */
exports.deleteReservation = async (req, res) => {
    try {
        const reservation = await Reservation.findByIdAndDelete(req.params.id);

        if (!reservation) {
            return res.status(404).json({
                success: false,
                message: 'Reserva no encontrada'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Reserva eliminada exitosamente',
            data: {}
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al eliminar la reserva',
            error: error.message
        });
    }
};

/**
 * Obtener estadísticas de reservas
 * GET /api/reservations/stats/overview
 */
exports.getReservationStats = async (req, res) => {
    try {
        const totalReservations = await Reservation.countDocuments();
        const pendingReservations = await Reservation.countDocuments({ status: 'pending' });
        const confirmedReservations = await Reservation.countDocuments({ status: 'confirmed' });
        const cancelledReservations = await Reservation.countDocuments({ status: 'cancelled' });

        const totalGuests = await Reservation.aggregate([
            {
                $group: {
                    _id: null,
                    total: { $sum: '$guests' }
                }
            }
        ]);

        res.status(200).json({
            success: true,
            stats: {
                total: totalReservations,
                pending: pendingReservations,
                confirmed: confirmedReservations,
                cancelled: cancelledReservations,
                totalGuests: totalGuests[0]?.total || 0
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al obtener estadísticas',
            error: error.message
        });
    }
};
