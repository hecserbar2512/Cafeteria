document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('nav a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (event) => {
            event.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    const reservationForm = document.getElementById('reservation-form');
    if (reservationForm) {
        reservationForm.addEventListener('submit', (event) => {
            event.preventDefault();
            const formData = new FormData(reservationForm);
            const data = Object.fromEntries(formData.entries());

            fetch('/api/reservations/create-reservation', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    alert('Reservation created successfully!');
                    reservationForm.reset();
                } else {
                    alert('Error creating reservation: ' + data.message);
                }
            })
            .catch(error => {
                console.error('Error:', error);
                alert('There was an error processing your reservation.');
            });
        });
    }
});