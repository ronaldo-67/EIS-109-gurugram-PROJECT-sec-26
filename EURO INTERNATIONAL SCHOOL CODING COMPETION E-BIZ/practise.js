
// ==========================================
// CART SYSTEM
// ==========================================

// FIX 1: You wrote cart = [] without declaring it.
// Use let because cart will be reassigned during checkout.
let cart = [];

// Get HTML elements
const cartLink = document.getElementById('cartLink');
const cartClose = document.getElementById('cartClose');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const cartWindow = document.getElementById('cartWindow');
const cartCount = document.getElementById('cartCount');

// ==========================================
// OPEN AND CLOSE CART
// ==========================================

// FIX 2: Your event listener was inside the function.
// Now the function only opens the cart.
function showCartWindow() {
    cartWindow.classList.remove('hidden');
    cartWindow.classList.add('flex');
}

// FIX 3: You attached the close event to cartLink
// instead of cartClose.
function closeCartWindow() {
    cartWindow.classList.add('hidden');
    cartWindow.classList.remove('flex');
}

// Event listener for opening cart
cartLink.addEventListener('click', function(e) {
    e.preventDefault();
    showCartWindow();
});

// Event listener for closing cart
cartClose.addEventListener('click', function() {
    closeCartWindow();
});


// ==========================================
// ADD TO CART
// ==========================================

document.querySelectorAll('.buyButton').forEach(button => {

    button.addEventListener('click', function() {

        let name = this.dataset.name;

        // Convert dataset price from string to number.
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


// ==========================================
// UPDATE CART
// ==========================================

function updateCart() {

    // FIX 4: Clear previous cart HTML.
    // Otherwise old products will keep duplicating.
    cartItems.innerHTML = '';

    let total = 0;
    let count = 0;

    cart.forEach((item, index) => {

        let itemTotal = item.price * item.quantity;

        total += itemTotal;

        // FIX 5: You forgot count += item.quantity.
        // Without this, cartCount will always remain 0.
        count += item.quantity;

        const itemDiv = document.createElement('div');

        // FIX 6: flex-column is not a Tailwind class.
        // Correct class is flex-col.
        itemDiv.className = 'border-b border-gray-500 py-4 flex flex-col gap-1';


        // Product name
        const productName = document.createElement('strong');

        productName.className = 'text-white text-base';

        productName.textContent = item.name;


        // Product price
        const productPrice = document.createElement('p');

        productPrice.className = 'text-gray-400 text-sm';

        productPrice.textContent = `$${item.price.toFixed(2)} * ${item.quantity}`;


        // Subtotal
        const subTotal = document.createElement('p');

        // FIX 7: JavaScript uses className, not classname.
        subTotal.className = 'text-white font-bold';

        subTotal.textContent = `Subtotal: $${itemTotal.toFixed(2)}`;


        // Remove button
        const removeButton = document.createElement('button');

        removeButton.textContent = 'Remove';

        removeButton.className = 'self-start bg-red-600 text-white px-3 py-1.5 transition-colors cursor-pointer';

        removeButton.addEventListener('click', function() {
            removeItem(index);
        });


        // Append children to parent
        itemDiv.appendChild(productName);
        itemDiv.appendChild(productPrice);
        itemDiv.appendChild(subTotal);
        itemDiv.appendChild(removeButton);

        cartItems.appendChild(itemDiv);

    });

    // Update cart total and count
    cartTotal.textContent = total.toFixed(2);

    cartCount.textContent = count;

}


// ==========================================
// REMOVE ITEM
// ==========================================

function removeItem(index) {

    cart.splice(index, 1);

    updateCart();

}


// ==========================================
// CHECKOUT SYSTEM
// ==========================================

const buyNow = document.getElementById('buyNow');

buyNow.addEventListener('click', function() {

    // Check if cart is empty
    if (cart.length === 0) {

        alert('Your Cart is Empty');

        return;
    }


    // Get delivery address
    let address = prompt('Please enter delivery address');


    // FIX 8: You wrote address.trim("").
    // trim() doesn't take an argument.
    // You must compare its result with an empty string.
    if (address === null || address.trim() === "") {

        alert('Please enter a valid delivery address');

        return;
    }


    // Calculate total using reduce()
    let total = cart.reduce((sum, item) => {

        return sum + (item.price * item.quantity);

    }, 0);


    // Confirm order
    alert(
        'YOUR DELIVERY IS CONFIRMED !! \n\n' +
        'THANK YOU FOR SHOPPING WITH NITROGEN \n\n' +
        'Your delivery address is: \n' +
        address.trim() +
        '\n\nYour total price is: $' +
        total.toFixed(2)
    );


    // Empty cart after checkout
    cart = [];

    updateCart();

    // Close cart window
    closeCartWindow();

});


// ==========================================
// SLIDER SYSTEM
// ==========================================

// Get slider elements
const wrapper = document.querySelector('.sliderWrapper');

const slides = document.querySelectorAll('.sliderItem');

const prev = document.querySelector('.prev');

const next = document.querySelector('.next');

const dotsContainer = document.querySelector('.sliderDots');

let currentIndex = 0;


// ==========================================
// CREATE SLIDER DOTS
// ==========================================

slides.forEach((item, index) => {

    const dot = document.createElement('span');

    // FIX 9: You wrote classname instead of className.
    // FIX 10: You wrote w-h instead of w-3.
    dot.className = 'w-3 h-3 rounded-full bg-gray-500 cursor-pointer transition-all duration-300 inline-block';


    // Dot click event
    dot.addEventListener('click', function() {

        currentIndex = index;

        updateSlider();

        restartAutoSlide();

    });


    dotsContainer.appendChild(dot);

});


// Select all dots
const dots = document.querySelectorAll('.sliderDots span');


// ==========================================
// UPDATE SLIDER
// ==========================================

function updateSlider() {

    // FIX 11: You wrote translateX ( with a space.
    // Correct CSS syntax is translateX( without a space.
    wrapper.style.transform = `translateX(-${currentIndex * 100}vw)`;


    // Update dots
    dots.forEach((dot, index) => {

        if (index === currentIndex) {

            dot.className = 'w-3 h-3 rounded-full bg-red-600 cursor-pointer transition-all duration-300 inline-block scale-125';

        } else {

            dot.className = 'w-3 h-3 rounded-full bg-gray-500 cursor-pointer transition-all duration-300 inline-block';

        }

    });

}


// ==========================================
// NEXT SLIDE
// ==========================================

function nextSlide() {

    currentIndex++;

    if (currentIndex >= slides.length) {

        currentIndex = 0;

    }

    updateSlider();

}


// ==========================================
// PREVIOUS SLIDE
// ==========================================

function previousSlide() {

    currentIndex--;

    if (currentIndex < 0) {

        currentIndex = slides.length - 1;

    }

    updateSlider();

}


// ==========================================
// SLIDER NAVIGATION BUTTONS
// ==========================================

next.addEventListener('click', function() {

    nextSlide();

    restartAutoSlide();

});


// FIX 12: You accidentally attached this listener to next.
// It must be attached to prev.
prev.addEventListener('click', function() {

    previousSlide();

    restartAutoSlide();

});


// ==========================================
// AUTOMATIC SLIDER
// ==========================================

let autoSlide;

function startAutoSlide() {

    autoSlide = setInterval(nextSlide, 5000);

}


function restartAutoSlide() {

    clearInterval(autoSlide);

    startAutoSlide();

}


// ==========================================
// JUMP TO SLIDE
// ==========================================

function jumpToSlide(targetID) {

    let target = document.getElementById(targetID);

    if (target) {

        let slide = target.closest('.sliderItem');

        if (slide) {

            currentIndex = Array.from(slides).indexOf(slide);

            updateSlider();

            restartAutoSlide();

            window.scroll({

                top: 0,

                behavior: 'smooth'

            });

        }

    }

}


// ==========================================
// NAVBAR LINKS
// ==========================================

// Select navbar links whose href starts with #
document.querySelectorAll("nav a[href^='#']").forEach(link => {

    link.addEventListener('click', function(e) {

        e.preventDefault();

        let targetID = this.getAttribute('href').substring(1);

        jumpToSlide(targetID);

    });

});


// ==========================================
// INITIALIZE SLIDER
// ==========================================

updateSlider();

startAutoSlide();
