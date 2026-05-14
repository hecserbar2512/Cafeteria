// ===========================
// MODELO DE RESERVA
// ===========================
const mongoose = require('mongoose');

const reservationSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'El nombre es requerido'],
            trim: true,
            minlength: [2, 'El nombre debe tener al menos 2 caracteres'],
            maxlength: [100, 'El nombre no puede exceder 100 caracteres']
        },
        email: {
            type: String,
            required: [true, 'El email es requerido'],
            trim: true,
            lowercase: true,
            match: [
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                'Por favor proporciona un email válido'
            ]
        },
        phone: {
            type: String,
            required: [true, 'El teléfono es requerido'],
            trim: true,
            match: [
                /^\d{10,}$/,
                'El teléfono debe tener al menos 10 dígitos'
            ]
        },
        date: {
            type: Date,
            required: [true, 'La fecha de la reserva es requerida'],
            validate: {
                validator: function(value) {
                    return value > new Date();
                },
                message: 'La fecha debe ser mayor a la fecha actual'
            }
        },
        guests: {
            type: Number,
            required: [true, 'El número de huéspedes es requerido'],
            min: [1, 'Debe haber al menos 1 huésped'],
            max: [100, 'No se pueden reservar para más de 100 huéspedes']
        },
        message: {
            type: String,
            trim: true,
            maxlength: [500, 'El mensaje no puede exceder 500 caracteres'],
            default: ''
        },
        status: {
            type: String,
            enum: ['pending', 'confirmed', 'cancelled'],
            default: 'pending'
        },
        createdAt: {
            type: Date,
            default: Date.now,
            index: true
        },
        updatedAt: {
            type: Date,
            default: Date.now
        }
    },
    {
        timestamps: true,
        collection: 'reservations'
    }
);

// Índices para optimización
reservationSchema.index({ email: 1 });
reservationSchema.index({ date: 1 });
reservationSchema.index({ status: 1 });

// Middleware para actualizar updatedAt
reservationSchema.pre('save', function(next) {
    this.updatedAt = Date.now();
    next();
});

// Método para obtener información formateada
reservationSchema.methods.toJSON = function() {
    const obj = this.toObject();
    obj.dateFormatted = this.date.toLocaleDateString('es-ES');
    return obj;
};

// Método estático para obtener reservas por rango de fecha
reservationSchema.statics.getByDateRange = function(startDate, endDate) {
    return this.find({
        date: {
            $gte: startDate,
            $lte: endDate
        }
    });
};

module.exports = mongoose.model('Reservation', reservationSchema);
