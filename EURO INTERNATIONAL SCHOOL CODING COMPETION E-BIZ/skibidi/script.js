// ===================================
// 1. CART SYSTEM - FIXED
// ===================================

let cart = [];

const cartLink = document.getElementById("cartLink");
const cartWindow = document.getElementById("cartWindow");
const closeCart = document.getElementById("closeCart");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cartCount");


// OPEN CART - toggle hidden/flex properly
cartLink.addEventListener("click", function(e) {
    e.preventDefault();
    cartWindow.classList.remove("hidden");
    cartWindow.classList.add("flex");
});


// CLOSE CART - always hide properly
closeCart.addEventListener("click", function() {
    cartWindow.classList.add("hidden");
    cartWindow.classList.remove("flex");
});


// ===================================
// 2. ADD PRODUCTS TO CART
// ===================================

document.querySelectorAll(".buyButton").forEach(button => {
    button.addEventListener("click", function() {
        let name = this.dataset.name;
        let price = Number(this.dataset.price);
        let existing = cart.find(item => item.name === name);

        if (existing) {
            existing.quantity++;
        } else {
            cart.push({ name: name, price: price, quantity: 1 });
        }

        updateCart();
    });
});


// ===================================
// 3. UPDATE CART - FIXED STYLING
// ===================================

function updateCart() {
    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach((item, index) => {
        let itemTotal = item.price * item.quantity;
        total += itemTotal;
        count += item.quantity;

        // Cart item with proper Tailwind - NO OVERLAP
        const itemDiv = document.createElement("div");
        itemDiv.className = "border-b border-gray-600 py-4 flex flex-col gap-1";

        const productName = document.createElement("strong");
        productName.className = "text-white text-base";
        productName.textContent = item.name;

        const productPrice = document.createElement("p");
        productPrice.className = "text-gray-400 text-sm";
        productPrice.textContent = `$${item.price} x ${item.quantity}`;

        const subtotal = document.createElement("p");
        subtotal.className = "text-white font-bold";
        subtotal.textContent = `Subtotal: $${itemTotal}`;

        // Remove button - proper spacing, no collision
        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";
        removeButton.className = "self-start bg-red-600 text-white px-3 py-1.5 rounded text-sm mt-2 hover:bg-red-700 transition-colors cursor-pointer";

        removeButton.addEventListener("click", function() {
            removeItem(index);
        });

        itemDiv.appendChild(productName);
        itemDiv.appendChild(productPrice);
        itemDiv.appendChild(subtotal);
        itemDiv.appendChild(removeButton);

        cartItems.appendChild(itemDiv);
    });

    // Update displays
    cartTotal.textContent = total.toFixed(2);
    cartCount.textContent = count;
}


// ===================================
// 4. REMOVE PRODUCTS
// ===================================

function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}


// ===================================
// 5. BUY NOW / CHECKOUT - FIXED
// ===================================

const buyNow = document.getElementById("buyNow");

buyNow.addEventListener("click", function() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let address = prompt("Enter your delivery address:");

    if (address === null || address.trim() === "") {
        alert("Please enter a valid delivery address.");
        return;
    }

    let total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    alert(
        "ORDER CONFIRMED!\n\n" +
        "Delivery Address: " + address.trim() + "\n\n" +
        "Total Amount: $" + total.toFixed(2) + "\n\n" +
        "Payment Method: Cash on Delivery\n\n" +
        "Thank you for shopping with NITROGEN!"
    );

    cart = [];
    updateCart();
    cartWindow.classList.add("hidden");
    cartWindow.classList.remove("flex");
});


// ===================================
// 6-8. SLIDER SYSTEM (UNCHANGED)
// ===================================

const wrapper = document.querySelector(".sliderWrapper");
const slides = document.querySelectorAll(".sliderItem");
const next = document.querySelector(".next");
const prev = document.querySelector(".prev");
const dotsContainer = document.querySelector(".sliderDots");
let currentIndex = 0;

// Create dots
slides.forEach((slide, index) => {
    const dot = document.createElement("span");
    dot.className = "w-3 h-3 rounded-full bg-gray-500 cursor-pointer transition-all duration-300 inline-block";
    
    dot.addEventListener("click", function() {
        currentIndex = index;
        updateSlider();
        restartAutoSlide();
    });
    
    dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll(".sliderDots span");

function updateSlider() {
    wrapper.style.transform = `translateX(-${currentIndex * 100}vw)`;
    
    dots.forEach((dot, index) => {
        if (index === currentIndex) {
            dot.className = "w-3 h-3 rounded-full bg-red-600 cursor-pointer transition-all duration-300 inline-block scale-125";
        } else {
            dot.className = "w-3 h-3 rounded-full bg-gray-500 cursor-pointer transition-all duration-300 inline-block";
        }
    });
}

function nextSlide() {
    currentIndex++;
    if (currentIndex >= slides.length) currentIndex = 0;
    updateSlider();
}

function previousSlide() {
    currentIndex--;
    if (currentIndex < 0) currentIndex = slides.length - 1;
    updateSlider();
}

next.addEventListener("click", function() { nextSlide(); restartAutoSlide(); });
prev.addEventListener("click", function() { previousSlide(); restartAutoSlide(); });

let autoSlide;
function startAutoSlide() { autoSlide = setInterval(nextSlide, 5000); }
function restartAutoSlide() { clearInterval(autoSlide); startAutoSlide(); }

updateSlider();
startAutoSlide();


// ===================================
// NAVIGATION JUMPING
// ===================================

function jumpToSlide(targetId) {
    let target = document.getElementById(targetId);
    if (target) {
        let slide = target.closest(".sliderItem");
        currentIndex = Array.from(slides).indexOf(slide);
        updateSlider();
        restartAutoSlide();
        window.scrollTo({ top: 0, behavior: "smooth" });
    }
}

// Updated selector for your Tailwind nav structure
document.querySelectorAll("nav a[href^='#']").forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();
        let targetId = this.getAttribute("href").substring(1);
        jumpToSlide(targetId);
    });
});

document.querySelectorAll(".footerLink").forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();
        let targetId = this.getAttribute("data-target");
        jumpToSlide(targetId);
    });
});