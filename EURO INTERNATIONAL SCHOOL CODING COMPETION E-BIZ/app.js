let cart = [];

const cartLink = document.getElementById('cartLink');
const cartCount = document.getElementById('cartCount');
const cartWindow = document.getElementById('cartWindow');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const buyNow = document.getElementById('buyNow');

cartLink.addEventListener('click', function (e) {
    e.preventDefault();
    cartWindow.classList.remove('hidden');
    cartWindow.classList.add('flex');
});

closeCart.addEventListener('click', function () {
    cartWindow.classList.add('hidden');
    cartWindow.classList.remove('flex');
});


document.querySelectorAll('.buyButton').forEach(button => {
    button.addEventListener('click', function () {
        const name = this.dataset.name;
        const price = Number(this.dataset.price);
        const existing = cart.find(item => item.name === name);

        if (existing) {
            existing.quantity++;
        } else {
            cart.push({ name: name, price: price, quantity: 1 });
        }
        updateCart();
    });
});

function updateCart() {
    cartItems.innerHTML = '';
    let total = 0;
    let count = 0;

    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        count += item.quantity;

        const itemDiv = document.createElement('div');

        const productName = document.createElement('strong');
        productName.textContent = item.name;

        const productPrice = document.createElement('p');
        productPrice.textContent = `$${item.price} x ${item.quantity}`;

        const subTotal = document.createElement('p');
        subTotal.textContent = `SUBTOTAL: $${itemTotal}`;

        const removeButton = document.createElement('button');
        removeButton.type = 'button';
        removeButton.textContent = 'Remove';
        removeButton.classList.add('removeBtn');
        removeButton.addEventListener('click', () => removeItem(index));

        itemDiv.append(productName, productPrice, subTotal, removeButton);
        cartItems.appendChild(itemDiv);
    });

    cartTotal.textContent = total;
    cartCount.textContent = count;
}

function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

buyNow.addEventListener('click', function () {
    if (cart.length === 0) {
        alert('YOUR CART IS EMPTY');
        return;
    }

    const address = prompt('PLEASE ENTER YOUR ADDRESS');
    if (address === null || address.trim() === '') {
        alert('PLEASE ENTER A VALID ADDRESS');
        return;
    }

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    alert(`ORDER PLACED! Total: $${total}\nDelivering to: ${address}`);

    cart = [];
    updateCart();
	
});

// Slider
const wrapper = document.querySelector('.sliderWrapper');
const slides = document.querySelectorAll('.sliderItems');
const next = document.querySelector('.next');
const prev = document.querySelector('.prev');
const dotsContainer = document.querySelector('.sliderDots');
let currentIndex = 0;
let autoSlide;

slides.forEach((slide, index) => {
    const dot = document.createElement('span');
    dot.addEventListener('click', function () {
        currentIndex = index;
        updateSlider();
        restartAutoSlide();
    });
    dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll('.sliderDots span');

function updateSlider() {
    wrapper.style.transform = `translateX(-${currentIndex * 100}%)`;
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentIndex);
    });
}

function nextSlide() {
    currentIndex = (currentIndex + 1) % slides.length;
    updateSlider();
}

function previousSlide() {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    updateSlider();
}

next.addEventListener('click', () => {
    nextSlide();
    restartAutoSlide();
});

prev.addEventListener('click', () => {
    previousSlide();
    restartAutoSlide();
});

function startAutoSlide() {
    autoSlide = setInterval(nextSlide, 5000);
}

function restartAutoSlide() {
    clearInterval(autoSlide);
    startAutoSlide();

}

updateSlider();
startAutoSlide();