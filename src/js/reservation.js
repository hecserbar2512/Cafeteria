const reservationForm = document.getElementById('reservation-form');
const nameInput = document.getElementById('name');
const dateInput = document.getElementById('date');
const timeInput = document.getElementById('time');
const partySizeInput = document.getElementById('party-size');
const messageContainer = document.getElementById('message-container');

reservationForm.addEventListener('submit', function(event) {
    event.preventDefault();
    
    const name = nameInput.value.trim();
    const date = dateInput.value;
    const time = timeInput.value;
    const partySize = partySizeInput.value;

    if (validateForm(name, date, time, partySize)) {
        createReservation(name, date, time, partySize);
    } else {
        displayMessage('Please fill in all fields correctly.', 'error');
    }
});

function validateForm(name, date, time, partySize) {
    return name && date && time && partySize;
}

function createReservation(name, date, time, partySize) {
    const reservationData = {
        name: name,
        date: date,
        time: time,
        partySize: partySize
    };

    fetch('/api/reservations/create-reservation', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(reservationData)
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        return response.json();
    })
    .then(data => {
        displayMessage('Reservation created successfully!', 'success');
        reservationForm.reset();
    })
    .catch(error => {
        displayMessage('There was a problem with your reservation: ' + error.message, 'error');
    });
}

function displayMessage(message, type) {
    messageContainer.textContent = message;
    messageContainer.className = type;
}