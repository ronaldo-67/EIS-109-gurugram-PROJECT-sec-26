let cart = [];
const cartLink = document.getElementById('cartLink');
const cartTotal = document.getElementById('cartTotal');
const cartCount = document.getElementById('cartCount');
const cartWindow = document.getElementById('cartWindow');
const cartItems = document.getElementById('cartItems');
const closeCart = document.getElementById('closeCart');

function showCartWindow() {
	cartLink.addEventListener('click', function(e){
		e.preventDefault();
		cartWindow.classList.remove('hidden');
		cartWindow.classList.add('flex');
	});
};
function hideCartWindow() {
	closeCart.addEventListener('click', function(){
		cartWindow.classList.add('hidden');
		cartWindow.classList.remove('flex');
	});
};
showCartWindow();
hideCartWindow();

document.querySelectorAll('.buyButton').forEach(button =>{
	button.addEventListener('click', function() {
		let productname = this.dataset.name;
		let productprice = Number(this.dataset.price);
		
		let existing = cart.find(item = item.name === name);
		
		if(existing){
			existing.quantity++;
		}else{
			cart.push({
				name:productname,
				price:productprice,
				quantity:1
			});
		}
		updateCart();
	});
});

function updateCart() {
	cartItems.innerHTML = '';
	
	let total = 0;
	let count - 0;
	
	cartItems.forEach((item, index) => {
		itemTotal = item.price * item.quantity;
		total += itemTotal;
		count += quantity;
		
		const itemDiv = document.createElement('div');
		itemDiv.className = 'border-b border-gray-400 py-4 flex flex-col'
		
		const productName = document.createElement('strong');
		productName.className = 'text-white text-base';
		productName.textContent = item.name;
		
		const productPrice = document.createElement('p');
		productPrice.className = 'text-gray-400 text-sm'
		productPrice.textContent = `$${item.price} * ${item.quantity}`
		
		const subTotal = document.createElement('p');
		subTotal.className = 'text-white font-bold';
		subTotal.textContent = `Subtotal $${itemTotal}`;
		
		const removeButton = document.createElement('button');
		removeButton.textContent = 'Remove';
		removeButton.className = 'self-start bg-red-600 text-white px-3 py-1.5 rounded-full hover:bg-red-700 transition-colors cursor-pointer'
		
		removeButton.addEventListener('click', function(e) {
			removeItem(index);
		});
		itemDiv.appendChild(productName);
		itemDiv.appendChild(productPrice);
		itemDiv.appendChild(subTotal);
		itemDiv.appendChild(removeButton);
		
		cartItems.appendChild(itemDiv);
		
	});
	cartTotal.textContent = total.toFixed();
	cartCount.textContent = count;
	
	
};
function.removeItem(index){
	cart.splice(index, 1);
	updateCart();
};

const buyNow =document.getElementById('buyNow')
buyNow.addEventListener('click', function() {
	if (cart === 0) {
		alert('Your Cart is Empty');
		return;
	}
	let address = prompt('Enter address');
	
	if(address === null || address.trim() = ''){
		alert('Please enter a valid address');
		return ;
	}
	
	alert('YOUR DELIVERY IS CONFIRMED \n\n YOUR DELIVERY ADDRESS IS' +address+ '\n\n PAYMENT METHOD IS CASH ON DELIVERY \n\n YOUR AMOUNT TO BE PAID IS' +itemTotal+ '\n\n THANKS FOR SHOPPING WITH US !!!!!!');
	
	cart = [];
	updateCart();
	hideCartWindow();
});

const wrapper = document.querySelector('.sliderWrapper');
const slides = document.querySelector('.sliderItem');
const next = document.querySelector('.next');
const prev = document.querySelector('.prev');
const dotContainer = document.querySelector('.sliderDots');

slides.forEach((slide, index) =>{
	dot = document.createElement('span');
	dot.className: 'w-3 h-3 rounded-full bg-gray-500 cursor-pointer transition-all duration-300 inline-block'
	
	dot.addEventListener('click', function() {
		let currentIndex = index;
		updateSlider();
		restartAutoSlide();
	});
	dotContainer.appendChild(dot);
});

