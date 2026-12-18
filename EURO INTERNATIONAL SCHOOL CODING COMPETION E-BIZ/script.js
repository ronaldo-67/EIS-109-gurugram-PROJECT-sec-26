
let cart = [];

// Cart elements
const cartLink = document.getElementById('cartLink');
const cartWindow = document.getElementById('cartWindow');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const cartCount = document.getElementById('cartCount');

// Open cart
cartLink.addEventListener('click', function(e) {
    e.preventDefault();
    cartWindow.classList.remove('hidden');
    cartWindow.classList.add('flex');
});

// Close cart
closeCart.addEventListener('click', function() {
    cartWindow.classList.add('hidden');
    cartWindow.classList.remove('flex');
});

// Add to cart
document.querySelectorAll('.buyButton').forEach(button => {
    button.addEventListener('click', function() {
        let name = this.dataset.name;
        let price = Number(this.dataset.price);

        let existing = cart.find(item => item.name === name);

        if (existing) {
            existing.quantity++;
        } else {
            cart.push({
                name: name,
                price: price,
                quantity: 1
            });
        }

        updateCart();
    });
});

// Update cart
function updateCart() {
    cartItems.innerHTML = '';

    let total = 0;
    let count = 0;

    cart.forEach((item, index) => {

        let itemTotal = item.price * item.quantity;

        total += itemTotal;
        count += item.quantity;

        const itemDiv = document.createElement('div');
        itemDiv.className = 'border-b border-gray-500 py-4 flex flex-col gap-1';

        const productName = document.createElement('strong');
        productName.className = 'text-white text-base';
        productName.textContent = item.name;

        const productPrice = document.createElement('p');
        productPrice.className = 'text-gray-400 text-sm';
        productPrice.textContent = `$${item.price.toFixed(2)} × ${item.quantity}`;

        const subTotal = document.createElement('p');
        subTotal.className = 'text-white font-bold';
        subTotal.textContent = `Subtotal: $${itemTotal.toFixed(2)}`;

        const removeButton = document.createElement('button');
        removeButton.textContent = 'Remove';
        removeButton.className = 'self-start bg-red-600 text-white px-3 py-1.5 transition-colors cursor-pointer';

        removeButton.addEventListener('click', function() {
            removeItem(index);
        });

        itemDiv.appendChild(productName);
        itemDiv.appendChild(productPrice);
        itemDiv.appendChild(subTotal);
        itemDiv.appendChild(removeButton);

        cartItems.appendChild(itemDiv);
    });

    cartTotal.textContent = total.toFixed(2);
    cartCount.textContent = count;
}

// Remove item
function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

// Buy now
const buyNow = document.getElementById('buyNow');

buyNow.addEventListener('click', function() {

    if (cart.length === 0) {
        alert('Your cart is Empty');
        return;
    }

    let address = prompt('Enter your Delivery Address');

    if (address === null || address.trim() === "") {
        alert('Please enter valid address');
        return;
    }

    let total = cart.reduce((sum, item) => {
        return sum + (item.price * item.quantity);
    }, 0);

    alert(
        'ORDER CONFIRMED \n\n' +
        'Delivery Address is: ' + address.trim() + '\n\n' +
        'Total Amount: $' + total.toFixed(2) + '\n\n' +
        'Payment Method: Cash on Delivery \n\n' +
        'Thank you for shopping NITROGEN !!'
    );

    cart = [];
    updateCart();

    cartWindow.classList.add('hidden');
    cartWindow.classList.remove('flex');
});

// SLIDER SYSTEM

const wrapper = document.querySelector('.sliderWrapper');
const slides = document.querySelectorAll('.sliderItem');
const next = document.querySelector('.next');
const prev = document.querySelector('.prev');
const dotsContainer = document.querySelector('.sliderDots');

let currentIndex = 0;

// Create dots
slides.forEach((item, index) => {

    const dot = document.createElement('span');

    dot.className = 'w-3 h-3 rounded-full bg-gray-500 cursor-pointer transition-all duration-300 inline-block';

    dot.addEventListener('click', function() {
        currentIndex = index;
        updateSlider();
        restartAutoSlide();
    });

    dotsContainer.appendChild(dot);
});

// Select dots
const dots = document.querySelectorAll('.sliderDots span');

// Update slider
function updateSlider() {

    wrapper.style.transform = `translateX(-${currentIndex * 100}vw)`;

    dots.forEach((dot, index) => {

        if (index === currentIndex) {
            dot.className = 'w-3 h-3 rounded-full bg-red-600 cursor-pointer transition-all duration-300 inline-block scale-125';
        } else {
            dot.className = 'w-3 h-3 rounded-full bg-gray-500 cursor-pointer transition-all duration-300 inline-block';
        }

    });
}

// Next slide
function nextSlide() {

    currentIndex++;

    if (currentIndex >= slides.length) {
        currentIndex = 0;
    }

    updateSlider();
}

// Previous slide
function previousSlide() {

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = slides.length - 1;
    }

    updateSlider();
}

// Navigation buttons
next.addEventListener('click', function() {
    nextSlide();
    restartAutoSlide();
});

prev.addEventListener('click', function() {
    previousSlide();
    restartAutoSlide();
});

// Automatic slider
let autoSlide;

function startAutoSlide() {
    autoSlide = setInterval(nextSlide, 5000);
}

function restartAutoSlide() {
    clearInterval(autoSlide);
    startAutoSlide();
}

// Jump to slide
function jumpToSlide(targetID) {

    let target = document.getElementById(targetID);

    if (target) {

        let slide = target.closest('.sliderItem');

        if (slide) {
            currentIndex = Array.from(slides).indexOf(slide);

            updateSlider();
            restartAutoSlide();

            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }
    }
}

// Navbar links
document.querySelectorAll("nav a[href^='#']").forEach(link => {

    link.addEventListener('click', function(e) {

        e.preventDefault();

        let targetID = this.getAttribute('href').substring(1);

        jumpToSlide(targetID);
    });
});

// Footer links
document.querySelectorAll('.footerLink').forEach(link => {

    link.addEventListener('click', function(e) {

        e.preventDefault();

        let targetID = this.getAttribute('data-target');

        jumpToSlide(targetID);
    });
});

// Initialize
updateSlider();
startAutoSlide();
