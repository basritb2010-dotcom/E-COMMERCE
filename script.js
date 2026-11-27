let menus = document.getElementById("menus");
let products = [];
let cart = [];

function rupiah(harga) {
    return "Rp" + (harga * 16000).toLocaleString("id-ID");
}

async function fetchData() {
    try {
        let response = await fetch("https://dummyjson.com/products");
        let data = await response.json();
        products = data.products;
        displayProducts(products);
        document.getElementById("status").innerHTML = "Katalog Produk";
    } catch {
        document.getElementById("status").innerHTML = "Gagal mengambil data!";
    }
}

function displayProducts(data) {
    menus.innerHTML = data.map(p => `
        <div class="menu-item">
            <img src="${p.thumbnail}">
            <h3>${p.title}</h3>
            <p class="price">${rupiah(p.price)}</p>
            <button onclick="addCart(${p.id})">+ Keranjang</button>
        </div>
    `).join("");
}


function searchProduct() {
    let key = document.getElementById("search").value.toLowerCase();
    displayProducts(products.filter(p => p.title.toLowerCase().includes(key)));
}

function addCart(id) {
    let item = cart.find(p => p.id === id);

    if (item) item.qty++;
    else cart.push({...products.find(p => p.id === id), qty: 1});

    updateCart();
}

function updateCart() {
    let total = 0;

    document.getElementById("cartItems").innerHTML = cart.map(p => {
        total += p.price * p.qty;
        return `
            <p>${p.title} x ${p.qty}
            <button onclick="removeCart(${p.id})">Hapus</button></p>
        `;
    }).join("");

    document.getElementById("count").innerHTML =
        cart.reduce((sum, p) => sum + p.qty, 0);

    document.getElementById("total").innerHTML = rupiah(total);
}

function removeCart(id) {
    cart = cart.filter(p => p.id !== id);
    updateCart();
}

function toggleCart() {
    let cartBox = document.getElementById("cart");
    cartBox.style.display =
        cartBox.style.display === "block" ? "none" : "block";
}

function checkout() {
    if (!cart.length) return alert("Keranjang masih kosong!");

    alert("Pesanan berhasil dibuat!\nTotal: " +
        document.getElementById("total").innerHTML);

    cart = [];
    updateCart();
    toggleCart();
}

fetchData();