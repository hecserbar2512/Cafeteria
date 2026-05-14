const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

const reservationsFilePath = path.join(__dirname, 'reservations.json');

// Create a new reservation
app.post('/api/reservations', (req, res) => {
    const { name, date, time, partySize, contactInfo } = req.body;

    if (!name || !date || !time || !partySize || !contactInfo) {
        return res.status(400).json({ error: 'All fields are required.' });
    }

    const newReservation = {
        id: Date.now(),
        name,
        date,
        time,
        partySize,
        contactInfo,
    };

    fs.readFile(reservationsFilePath, 'utf8', (err, data) => {
        if (err) {
            return res.status(500).json({ error: 'Error reading reservations file.' });
        }

        const reservations = JSON.parse(data || '[]');
        reservations.push(newReservation);

        fs.writeFile(reservationsFilePath, JSON.stringify(reservations, null, 2), (err) => {
            if (err) {
                return res.status(500).json({ error: 'Error saving reservation.' });
            }
            res.status(201).json(newReservation);
        });
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});