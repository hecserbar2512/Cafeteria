const menuContainer = document.getElementById('menu-container');

fetch('../data/menu.json')
    .then(response => response.json())
    .then(data => {
        displayMenu(data);
    })
    .catch(error => {
        console.error('Error fetching the menu:', error);
    });

function displayMenu(menuItems) {
    menuItems.forEach(item => {
        const menuItem = document.createElement('div');
        menuItem.classList.add('menu-item');

        const itemName = document.createElement('h3');
        itemName.textContent = item.name;

        const itemDescription = document.createElement('p');
        itemDescription.textContent = item.description;

        const itemPrice = document.createElement('span');
        itemPrice.textContent = `$${item.price.toFixed(2)}`;

        menuItem.appendChild(itemName);
        menuItem.appendChild(itemDescription);
        menuItem.appendChild(itemPrice);
        menuContainer.appendChild(menuItem);
    });
}