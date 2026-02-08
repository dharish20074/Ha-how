var sidenav = document.querySelector(".side-navbar");
function showNavbar() { sidenav.style.left="0"; }
function closeNavbar() { sidenav.style.left="-60%"; }

let cart = [];
const cartDrawer = document.getElementById("cart-drawer");

function toggleCart() {
    const rightValue = cartDrawer.style.right;
    cartDrawer.style.right = (rightValue === "0px") ? "-400px" : "0px";
}

function addToCart(name, price, img) {
    
    const existingItem = cart.find(item => item.name === name);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ name, price, img, quantity: 1 });
    }
    
    renderCart();
    
    cartDrawer.style.right = "0px";
}

function updateQuantity(index, change) {
    cart[index].quantity += change;
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1); 
    }
    renderCart();
}

function renderCart() {
    const container = document.getElementById("cart-items-container");
    const totalElem = document.getElementById("cart-total-price");
    const countElem = document.getElementById("cart-count");
    
    container.innerHTML = "";
    let total = 0;
    let count = 0;

    cart.forEach((item, index) => {
        total += item.price * item.quantity;
        count += item.quantity;

        container.innerHTML += `
            <div class="cart-item">
                <img src="${item.img}" alt="${item.name}">
                <div>
                    <p style="font-size:14px; font-weight:bold;">${item.name}</p>
                    <p>$${item.price}</p>
                    <div class="quantity-controls">
                        <button onclick="updateQuantity(${index}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="updateQuantity(${index}, 1)">+</button>
                    </div>
                </div>
                <i class="fa-solid fa-trash" onclick="updateQuantity(${index}, -${item.quantity})" style="color:red; cursor:pointer;"></i>
            </div>
        `;
    });

    totalElem.innerText = total.toFixed(2);
    countElem.innerText = count;
}

document.querySelectorAll(".new-arrival-container").forEach((container, i) => {
    const button = container.querySelector("button");
    const img = container.querySelector("img").src;
    const name = "Product " + (i + 1); 
    const price = 49.99;

    button.onclick = () => addToCart(name, price, img);
});