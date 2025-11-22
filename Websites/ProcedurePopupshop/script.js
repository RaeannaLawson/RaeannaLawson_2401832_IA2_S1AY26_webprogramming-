// Raeanna Lawson - ID# 2401832

// ---------- CART ----------
let cart = [];

// Load cart from localStorage
function loadCart() {
    let storedCart = localStorage.getItem("cart");
    if (storedCart) {
        cart = JSON.parse(storedCart);
    }
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// ---------- LOGIN ----------
function loginUser() {
    let username = document.getElementById("logUser").value;
    let password = document.getElementById("logPass").value;

    if (username === "" || password === "") {
        alert("Please fill out all fields.");
        return;
    }

    window.location.href = "homepage.html";
}

// ---------- REGISTER ----------
function registerUser() {
    let email = document.getElementById("regEmail").value;
    let username = document.getElementById("regUser").value;
    let password = document.getElementById("regPass").value;

    if (email === "" || username === "" || password === "") {
        alert("All fields are required.");
        return;
    }

    alert("Registration successful! You may now login.");
    window.location.href = "index.html";
}

// ---------- ADD TO CART ----------
function addToCart(itemName, price) {
    let found = cart.find(item => item.name === itemName);
    if (found) {
        found.quantity += 1;
    } else {
        cart.push({ name: itemName, price: price, quantity: 1 });
    }
    saveCart();
    alert(itemName + " added to cart!");
}

// ---------- UPDATE CART PAGE ----------
function updateCartPage() {
    let tableBody = document.getElementById("cart-items");
    if (!tableBody) return;

    tableBody.innerHTML = "";
    let subtotal = 0;

    cart.forEach(item => {
        let row = document.createElement("tr");
        let itemSubtotal = item.price * item.quantity;
        subtotal += itemSubtotal;

        row.innerHTML = `
            <td>${item.name}</td>
            <td>${item.price}</td>
            <td>${item.quantity}</td>
            <td>${itemSubtotal}</td>
        `;
        tableBody.appendChild(row);
    });

    let tax = 60; // fixed
    let discount = subtotal * 0.05;
    let finalTotal = subtotal + tax - discount;

    if (document.getElementById("cart-subtotal"))
        document.getElementById("cart-subtotal").innerText = subtotal;
    if (document.getElementById("cart-tax"))
        document.getElementById("cart-tax").innerText = tax;
    if (document.getElementById("cart-discount"))
        document.getElementById("cart-discount").innerText = discount.toFixed(0);
    if (document.getElementById("cart-final"))
        document.getElementById("cart-final").innerText = finalTotal.toFixed(0);
}

// ---------- CLEAR CART ----------
function clearCart() {
    cart = [];
    saveCart();
    updateCartPage();
    alert("Cart cleared!");
}

// ---------- GO TO CHECKOUT ----------
function goToCheckout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    window.location.href = "checkout.html";
}

// ---------- CHECKOUT ----------
function checkoutCart() {
    let name = document.getElementById("shipName").value;
    let address = document.getElementById("shipAddress").value;
    let cardNumber = document.getElementById("cardNumber").value;
    let cardExpiry = document.getElementById("cardExpiry").value;
    let cardCVV = document.getElementById("cardCVV").value;

    if (!name || !address || !cardNumber || !cardExpiry || !cardCVV) {
        alert("Please fill in all shipping and payment details.");
        return;
    }

    alert(`Thank you ${name}! Your purchase of JMD ${document.getElementById("cart-final").innerText} is confirmed.`);
    cart = [];
    saveCart();
    updateCartPage();
    window.location.href = "homepage.html";
}

// ---------- INITIALIZE ----------
window.onload = function() {
    loadCart();
    updateCartPage();
};
