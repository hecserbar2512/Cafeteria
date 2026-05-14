# Cafetería Premium - Complete Coffee Shop Website

Un proyecto profesional y funcional de sitio web para cafetería con reservas en tiempo real, interfaz moderna y backend completo.

## 🌟 Características

### Frontend
- ✅ Interfaz responsiva 100% en español
- ✅ Diseño moderno y elegante inspirado en café premium
- ✅ Navbar pegajoso con menú mobile
- ✅ Hero section atractivo
- ✅ Sección "Acerca de" con estadísticas
- ✅ Menú filtrable de productos
- ✅ Galería de imágenes
- ✅ Testimonios de clientes
- ✅ Sistema de reservas completo
- ✅ Botón flotante WhatsApp
- ✅ Animaciones suaves
- ✅ Validación de formularios en tiempo real
- ✅ Footer informativo
- ✅ Scroll suave
- ✅ SEO optimizado
- ✅ Totalmente accesible

### Backend
- ✅ Servidor Express.js configurado
- ✅ MongoDB connection con Mongoose
- ✅ API REST completa
- ✅ Validación de datos con express-validator
- ✅ Manejo de errores robusto
- ✅ CORS habilitado
- ✅ Logging con Morgan
- ✅ Variables de ambiente con dotenv
- ✅ Estructura escalable y mantenible
- ✅ Estadísticas de reservas

### Database
- ✅ Modelo Reservation con validaciones
- ✅ Índices para optimización
- ✅ Timestamps automáticos
- ✅ Métodos personalizados

## 📁 Estructura del Proyecto

```
Cafeteria/
│
├── frontend/
│   ├── index.html              # Página principal
│   ├── css/
│   │   └── style.css           # Estilos completos
│   ├── js/
│   │   └── script.js           # JavaScript funcional
│   └── images/                 # Carpeta para imágenes
│
├── backend/
│   ├── server.js               # Servidor principal
│   ├── package.json            # Dependencias
│   ├── .env                    # Variables de ambiente
│   ├── .env.example            # Template .env
│   ├── routes/
│   │   └── reservations.js     # Rutas de API
│   ├── models/
│   │   └── Reservation.js      # Modelo MongoDB
│   ├── controllers/
│   │   └── reservationController.js  # Lógica de negocio
│   └── config/
│       └── db.js               # Conexión MongoDB
│
└── README.md                   # Este archivo
```

## 🚀 Instalación y Configuración

### Requisitos Previos
- Node.js (v14 o superior)
- npm o yarn
- MongoDB (localmente o en la nube)

### Paso 1: Clonar o descargar el proyecto
```bash
cd Cafeteria
```

### Paso 2: Instalar dependencias del Backend
```bash
cd backend
npm install
```

### Paso 3: Configurar variables de ambiente
```bash
# Copiar el archivo de ejemplo
cp .env.example .env

# Editar .env con tus configuraciones
# Asegurate de tener MongoDB corriendo
```

### Paso 4: Iniciar MongoDB
```bash
# Si MongoDB está instalado localmente
mongod
```

### Paso 5: Iniciar el servidor backend
```bash
# Modo producción
npm start

# Modo desarrollo (con auto-reload)
npm run dev
```

El servidor estará disponible en: `http://localhost:5000`

### Paso 6: Servir el Frontend
Opción A - Usar un servidor local simple:
```bash
cd frontend
python -m http.server 8000
# o si tienes Python 2
python -m SimpleHTTPServer 8000
```

Opción B - Usar live-server (npm):
```bash
npm install -g live-server
cd frontend
live-server
```

Opción C - Usar VS Code Live Server (Extensión)
- Click derecho en index.html
- "Open with Live Server"

El frontend estará disponible en: `http://localhost:3000` o `http://localhost:8000`

## 📡 API Endpoints

### GET /api/reservations
Obtiene todas las reservas
```bash
GET http://localhost:5000/api/reservations
GET http://localhost:5000/api/reservations?status=pending
GET http://localhost:5000/api/reservations?limit=10&page=1
```

### GET /api/reservations/:id
Obtiene una reserva específica
```bash
GET http://localhost:5000/api/reservations/[RESERVATION_ID]
```

### POST /api/reservations
Crea una nueva reserva
```bash
POST http://localhost:5000/api/reservations
Content-Type: application/json

{
  "name": "Juan Pérez",
  "email": "juan@example.com",
  "phone": "5551234567",
  "date": "2024-12-25T19:00:00Z",
  "guests": 4,
  "message": "Mesa cerca de la ventana"
}
```

### PUT /api/reservations/:id
Actualiza una reserva
```bash
PUT http://localhost:5000/api/reservations/[RESERVATION_ID]
Content-Type: application/json

{
  "status": "confirmed"
}
```

### DELETE /api/reservations/:id
Elimina una reserva
```bash
DELETE http://localhost:5000/api/reservations/[RESERVATION_ID]
```

### GET /api/reservations/stats/overview
Obtiene estadísticas de reservas
```bash
GET http://localhost:5000/api/reservations/stats/overview
```

## 🎨 Personalización

### Colores
Los colores principales se encuentran en `frontend/css/style.css` en las variables CSS:
```css
:root {
    --primary-color: #8B4513;      /* Marrón café */
    --secondary-color: #F5E6D3;    /* Crema */
    --accent-color: #C17A4A;       /* Cobre */
    /* ... más colores */
}
```

### Contacto
Actualiza los datos de contacto en:
- `frontend/index.html` - Footer y WhatsApp button
- `backend/.env` - CORS_ORIGIN

## 🔒 Seguridad

- ✅ Validación de entrada en backend
- ✅ CORS configurado
- ✅ Headers de seguridad
- ✅ Sanitización de email
- ✅ Validación de teléfono
- ✅ Protección contra XSS

## 📊 Base de Datos - Modelo Reservation

```javascript
{
  _id: ObjectId,
  name: String,              // Nombre completo (2-100 caracteres)
  email: String,             // Email válido
  phone: String,             // Teléfono (10+ dígitos)
  date: Date,                // Fecha futura
  guests: Number,            // 1-100 personas
  message: String,           // Mensaje opcional (0-500 caracteres)
  status: String,            // 'pending' | 'confirmed' | 'cancelled'
  createdAt: Date,           // Auto-generado
  updatedAt: Date            // Auto-generado
}
```

## 🧪 Testing Manual

### Crear una Reserva
1. Ir a http://localhost:3000
2. Ir a la sección "Haz Tu Reserva"
3. Completar el formulario
4. Hacer clic en "Enviar Reserva"
5. Ver mensaje de éxito

### Verificar en MongoDB
```bash
# Usar MongoDB Compass o mongo CLI
use cafeteria-premium
db.reservations.find().pretty()
```

## 📱 Responsividad

El sitio es completamente responsivo:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (320px - 767px)

## ♿ Accesibilidad

- ✅ HTML semántico
- ✅ ARIA labels
- ✅ Contraste de colores
- ✅ Validación clara de formularios
- ✅ Navegación con teclado

## 🚀 Despliegue

### Frontend (Vercel, Netlify, GitHub Pages)
```bash
# Desplegar carpeta frontend
```

### Backend (Heroku, Railway, Render)
```bash
# Asegurate de actualizar MONGODB_URI y CORS_ORIGIN
# en las variables de ambiente del servidor
```

## 📝 Notas Importantes

1. **MongoDB Local**: Si usas MongoDB localmente, asegurate de que esté corriendo
2. **CORS**: Actualiza `CORS_ORIGIN` en `.env` según donde despliegues
3. **WhatsApp**: Actualiza el número en `index.html` (línea del botón flotante)
4. **Emails**: Puedes agregar un servicio de email (Nodemailer) en el backend
5. **Admin Dashboard**: La estructura está lista para agregar un panel admin

## 🔧 Próximos Pasos

Funcionalidades que puedes agregar:
- [ ] Autenticación de admin
- [ ] Panel de admin para gestionar reservas
- [ ] Envío de emails de confirmación
- [ ] Integración de pagos
- [ ] Notificaciones por SMS
- [ ] Chat en vivo
- [ ] Sistema de reseñas
- [ ] Carrito de compras

## 📄 Licencia

Código abierto - Libre para usar y modificar

## 👨‍💻 Soporte

Para consultas o problemas:
1. Revisa la consola del navegador (F12)
2. Revisa los logs del servidor
3. Verifica la conexión a MongoDB
4. Asegurate que los puertos no estén en uso

## 🎉 ¡Listo para producción!

Este es un proyecto completamente funcional y listo para usar en producción. Disfruta tu sitio web de cafetería.

---

**Desarrollado con ☕ y ❤️**
