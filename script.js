// Basic JavaScript functionality for Online Food Ordering

document.addEventListener('DOMContentLoaded', () => {

    // 1. Basic interactivity for Sidebar links (Cart, Order Now)
    const sidebarLinks = document.querySelectorAll('.Sidebar .box2 a');
    
    sidebarLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const linkText = link.textContent.trim();
            if (linkText === 'Order Now' || linkText === 'Cart') {
                e.preventDefault(); // Prevent default linking for demonstration
                alert(`Your ${linkText} is currently empty. Please add items to proceed!`);
            } else if (linkText === 'Track Order') {
                e.preventDefault();
                alert('Order tracking feature coming soon!');
            }
        });
    });

    // 2. Hover effect for popular dishes
    const dishCards = document.querySelectorAll('.dish');
    dishCards.forEach(dish => {
        dish.addEventListener('mouseenter', () => {
            dish.style.transform = 'scale(1.05)';
            dish.style.transition = 'transform 0.3s ease';
        });
        dish.addEventListener('mouseleave', () => {
            dish.style.transform = 'scale(1)';
        });
    });

    // 3. Dynamic Greeting based on time of day
    const welcomeHeading = document.querySelector('.child1 h2');
    if (welcomeHeading) {
        const hour = new Date().getHours();
        let greeting = 'Welcome to';
        if (hour < 12) greeting = 'Good Morning! Welcome to';
        else if (hour < 18) greeting = 'Good Afternoon! Welcome to';
        else greeting = 'Good Evening! Welcome to';
        
        // Update the text, assuming it was "Welcome to Cloud Kitchen"
        welcomeHeading.textContent = `${greeting} Cloud Kitchen`;
    }

});
