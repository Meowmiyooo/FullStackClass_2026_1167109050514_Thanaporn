let products = [
    {
        id: 1,
        name: "เซ็ตตุ๊กตาคู่ MOCHI & BUNNY",
        category: "Plush Collection",
        price: 690
    },
    {
        id: 2,
        name: "พวงกุญแจอะคริลิกคู่ MIMI & BROWNIE",
        category: "Mini Buddy",
        price: 259
    },
    {
        id: 3,
        name: "กล่องสุ่มคู่รัก Mystery Pair Box Vol.1",
        category: "Mystery Pair Box",
        price: 390
    },
    {
        id: 4,
        name: "ชุดเสื้อผ้าจิ๋ว & หมวกไหมพรม",
        category: "Dress Me Up",
        price: 199
    },
    {
        id: 5,
        name: "Little Gift Set กล่องของขวัญวันครบรอบ",
        category: "Little Gift Set",
        price: 890
    }
];

let cart = [];
let currentFilter = "ทั้งหมด";

const productList = document.getElementById("productList");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");

function generatePairId() {
    const num = Math.floor(1000 + Math.random() * 9000);
    return `PAIR-${num}`;
}

function renderProducts() {
    productList.innerHTML = "";
    const filtered = currentFilter === "ทั้งหมด"
        ? products
        : products.filter(p => p.category === currentFilter);

    if (filtered.length === 0) {
        productList.innerHTML = `
            <div class="col-12 text-center py-5 text-muted">
                <i class="bi bi-inbox fs-1 d-block mb-2"></i>
                ยังไม่มีสินค้าในหมวดหมู่นี้
            </div>`;
        return;
    }

    filtered.forEach(product => {
        const col = document.createElement("div");
        col.className = "col-md-6 col-lg-4";
        col.innerHTML = `
            <div class="card card-pastel h-100">
                <div class="card-body d-flex flex-column p-4">
                    <div class="mb-2">
                        <span class="badge badge-category">${product.category}</span>
                    </div>
                    <h6 class="card-title fw-semibold mb-1">${product.name}</h6>
                    <p class="price-text mb-3">฿${Number(product.price).toFixed(2)}</p>

                    <div class="custom-box mb-3">
                        <label class="form-label small fw-medium mb-1">
                            <i class="bi bi-magic me-1"></i>Build Your Pair
                        </label>
                        <select id="char1-${product.id}" class="form-select form-select-sm mb-2 rounded-3">
                            <option value="MOCHI (หมี)">ตัวที่ 1: MOCHI (หมี)</option>
                            <option value="BUNNY (กระต่าย)">ตัวที่ 1: BUNNY (กระต่าย)</option>
                            <option value="MIMI (แมว)">ตัวที่ 1: MIMI (แมว)</option>
                            <option value="BROWNIE (หมา)">ตัวที่ 1: BROWNIE (หมา)</option>
                        </select>
                        <select id="char2-${product.id}" class="form-select form-select-sm mb-2 rounded-3">
                            <option value="BUNNY (กระต่าย)">ตัวที่ 2: BUNNY (กระต่าย)</option>
                            <option value="MOCHI (หมี)">ตัวที่ 2: MOCHI (หมี)</option>
                            <option value="MIMI (แมว)">ตัวที่ 2: MIMI (แมว)</option>
                            <option value="BROWNIE (หมา)">ตัวที่ 2: BROWNIE (หมา)</option>
                        </select>
                        <input type="text" id="pairname-${product.id}" class="form-control form-control-sm rounded-3" placeholder="ตั้งชื่อคู่ / ข้อความในการ์ด">
                    </div>

                    <button class="btn btn-pastel mt-auto w-100" onclick="addToCart(${product.id})">
                        <i class="bi bi-cart-plus me-1"></i> Add to cart
                    </button>
                </div>
            </div>
        `;
        productList.appendChild(col);
    });
}


document.querySelectorAll(".btn-filter").forEach(btn => {
    btn.addEventListener("click", function () {
        document.querySelectorAll(".btn-filter").forEach(b => b.classList.remove("active"));
        this.classList.add("active");
        currentFilter = this.getAttribute("data-category");
        renderProducts();
    });
});

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const char1 = document.getElementById(`char1-${productId}`).value;
    const char2 = document.getElementById(`char2-${productId}`).value;
    const pairNameEl = document.getElementById(`pairname-${productId}`);
    const pairName = pairNameEl.value.trim() !== "" ? pairNameEl.value.trim() : "ไม่ระบุชื่อคู่";

    const cartKey = `${productId}-${char1}-${char2}-${pairName}`;
    const existing = cart.find(item => item.cartKey === cartKey);

    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({
            cartKey,
            pairId: generatePairId(),
            ...product,
            char1,
            char2,
            pairName,
            qty: 1
        });
    }

    pairNameEl.value = "";
    renderCart();
}

function removeFromCart(cartKey) {
    cart = cart.filter(item => item.cartKey !== cartKey);
    renderCart();
}

function renderCart() {
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    cartCount.textContent = totalQty;

    if (cart.length === 0) {
        cartItems.innerHTML = `<p class="text-muted text-center mt-5">ยังไม่มีสินค้าในตะกร้า</p>`;
        cartTotal.textContent = "฿0.00";
        return;
    }

    let html = "";
    let totalPrice = 0;

    cart.forEach(item => {
        const subTotal = item.price * item.qty;
        totalPrice += subTotal;
        html += `
            <div class="d-flex justify-content-between align-items-start border-bottom py-3">
                <div class="me-2">
                    <div class="fw-medium">${item.name}</div>
                    <div class="custom-note">
                        <strong>${item.pairId}</strong> | ${item.char1} × ${item.char2}<br>
                        ชื่อคู่/การ์ด: ${item.pairName}
                    </div>
                    <div class="mt-1"><small class="text-muted">฿${Number(item.price).toFixed(2)} × ${item.qty}</small></div>
                </div>
                <div class="text-end">
                    <div class="fw-semibold mb-1">฿${subTotal.toFixed(2)}</div>
                    <button class="btn btn-sm btn-outline-danger rounded-circle" onclick="removeFromCart('${item.cartKey.replace(/'/g, "\\'")}')">
                        <i class="bi bi-trash"></i>
                    </button>
                </div>
            </div>
        `;
    });

    cartItems.innerHTML = html;
    cartTotal.textContent = `฿${totalPrice.toFixed(2)}`;
}

function checkout() {
    if (cart.length === 0) {
        alert("กรุณาเลือกสินค้าใส่ตะกร้าก่อนครับ");
        return;
    }
    alert(`ยืนยันคำสั่งซื้อสำเร็จ! ยอดรวมทั้งหมด ${cartTotal.textContent}`);
    cart = [];
    renderCart();
}

// Login / Logout จำลอง
document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const username = document.getElementById("loginUsername").value.trim();

    document.getElementById("loginBtn").classList.add("d-none");
    document.getElementById("userGreeting").classList.remove("d-none");
    document.getElementById("userGreeting").classList.add("d-flex");
    document.getElementById("userNameDisplay").textContent = `สวัสดี, ${username}`;

    bootstrap.Modal.getInstance(document.getElementById("loginModal")).hide();
    this.reset();
});

function logout() {
    document.getElementById("loginBtn").classList.remove("d-none");
    document.getElementById("userGreeting").classList.add("d-none");
    document.getElementById("userGreeting").classList.remove("d-flex");
}

renderProducts();
renderProducts();