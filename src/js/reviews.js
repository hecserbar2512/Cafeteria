const reviewsContainer = document.getElementById('reviews-container');

fetch('../data/reviews.json')
    .then(response => response.json())
    .then(data => {
        data.forEach(review => {
            const reviewCard = document.createElement('div');
            reviewCard.classList.add('review-card');

            const reviewContent = `
                <h3>${review.name}</h3>
                <p>Rating: ${review.rating} / 5</p>
                <p>${review.comment}</p>
            `;

            reviewCard.innerHTML = reviewContent;
            reviewsContainer.appendChild(reviewCard);
        });
    })
    .catch(error => {
        console.error('Error fetching reviews:', error);
        reviewsContainer.innerHTML = '<p>Sorry, we could not load the reviews at this time.</p>';
    });