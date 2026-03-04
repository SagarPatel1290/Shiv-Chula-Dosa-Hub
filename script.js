/**
 * ============================================================================
 * SHIV CHULA DOSA HUB - MAIN APP LOGIC
 * Description: Dynamic UI rendering, Shopping Cart, and WhatsApp Order Integration
 * Developer: Sagar Patel / https://github.com/SagarPatel1290
 * ============================================================================
 */

// ----------------------------------------------------------------------------
// 1. MENU DATA CONFIGURATION (Image Paths Updated to images/ folder)
// ----------------------------------------------------------------------------
const menuData = [
    {
        category: "Plain Paper", 
        id: "plain-paper",
        items: [
            { name: "Baby Paper",            price: 60,   image: "images/photo1.png" }, 
            { name: "Paper",                 price: 60,   image: "images/photo2.png" }, 
            { name: "Nylon Paper",           price: 70,   image: "images/photo3.png" }, 
            { name: "Onion Paper",           price: 80,   image: "images/photo4.png" }, 
            { name: "Chocolate Paper",       price: 80,   image: "images/photo5.png" }, 
            { name: "Schezwan Paper",        price: 70,   image: "images/photo6.png" },
            { name: "Paneer Schezwan",       price: 80,   image: "images/photo7.png" }, 
            { name: "Cheese Schezwan Paper", price: 110,  image: "images/photo8.png" }, 
            { name: "Garlic Paper",          price: 70,   image: "images/photo9.png" }, 
            { name: "Cheese Garlic",         price: 100,  image: "images/photo10.png" }, 
            { name: "Paneer Paper",          price: 70,   image: "images/photo11.png" }, 
            { name: "Cheese Paper",          price: 100,  image: "images/photo12.png" }
        ]
    },
    {
        category: "Masala Dosa", 
        id: "masala-dosa",
        items: [
            { name: "Masala",                 price: 100,  image: "images/photo13.png" }, 
            { name: "Paneer Masala",          price: 120,  image: "images/photo14.png" }, 
            { name: "Cheese Masala",          price: 140,  image: "images/photo15.png" }, 
            { name: "Gwalior Masala",         price: 150,  image: "images/photo16.png" }, 
            { name: "Cheese Gwalior Masala",  price: 180,  image: "images/photo17.png" }, 
            { name: "Paneer Cheese Masala",   price: 150,  image: "images/photo18.png" },
            { name: "Schezwan Masala",        price: 120,  image: "images/photo19.png" }, 
            { name: "Cheese Schezwan Masala", price: 150,  image: "images/photo20.png" }, 
            { name: "Paneer Schezwan Masala", price: 140,  image: "images/photo21.png" }, 
            { name: "Garlic Masala",          price: 120,  image: "images/photo22.png" }, 
            { name: "Cheese Garlic Masala",   price: 150,  image: "images/photo23.png" }, 
            { name: "Onion Masala",           price: 120,  image: "images/photo24.png" }
        ]
    },
    {
        category: "Maisoor Dosa", 
        id: "maisoor-dosa",
        items: [
            { name: "Maisoor (Surti Bhaji)",  price: 120,  image: "images/photo25.png" }, 
            { name: "Garlic Maisoor",         price: 130,  image: "images/photo26.png" }, 
            { name: "Cheese Garlic Maisoor",  price: 170,  image: "images/photo27.png" }, 
            { name: "Paneer Maisoor",         price: 140,  image: "images/photo28.png" }, 
            { name: "Cheese Maisoor",         price: 160,  image: "images/photo29.png" }, 
            { name: "Paneer Cheese Maisoor",  price: 170,  image: "images/photo30.png" },
            { name: "Special Matka Dosa",     price: 300,  image: "images/photo31.png" }, 
            { name: "Special Gotala",         price: 230,  image: "images/photo32.png" }
        ]
    },
    {
        category: "Fancy Dosa", 
        id: "fancy-dosa",
        items: [
            { name: "Jeeni Roll",             price: 180,  image: "images/photo33.png" }, 
            { name: "Raja Rani",              price: 180,  image: "images/photo34.png" }, 
            { name: "Spring Roll",            price: 180,  image: "images/photo35.png" }, 
            { name: "Paneer Chilly",          price: 180,  image: "images/photo36.png" }, 
            { name: "Cheese Chilly",          price: 190,  image: "images/photo37.png" }, 
            { name: "Dilkhush",               price: 180,  image: "images/photo38.png" },
            { name: "Chinese",                price: 160,  image: "images/photo39.png" }, 
            { name: "Pizza",                  price: 240,  image: "images/photo40.png" }, 
            { name: "Hyderabadi",             price: 180,  image: "images/photo41.png" }, 
            { name: "Burj Khalifa",           price: 300,  image: "images/photo42.png" },
            { name: "Special Rajawadi",       price: 250,  image: "images/photo43.png" }
        ]
    }
];

let cart = {}; 

// ------------------------------------------------------------
// 2. DYNAMIC UI RENDERING
// ------------------------------------------------------------
const navContainer = document.getElementById('navContainer');
const menuContainer = document.getElementById('menuContainer');

menuData.forEach((section, index) => {
    // Category Tabs
    const navBtn = document.createElement('button');
    navBtn.className = `cat-btn ${index === 0 ? 'active' : ''}`;
    navBtn.innerText = section.category;
    navBtn.onclick = () => switchTab(section.id, navBtn);
    navContainer.appendChild(navBtn);

    // Menu Sections
    let sectionHTML = `
        <div id="${section.id}" class="category-section ${index === 0 ? 'active-panel' : ''}">
            <h2 class="cat-title">${section.category} <span>${section.items.length} items</span></h2>
            <div class="grid-layout">
    `;

    section.items.forEach(item => {
        const safeId = item.name.replace(/\s+/g, '-').toLowerCase();
        const imageHTML = item.image && item.image !== "" 
            ? `<img src="${item.image}" class="food-img" alt="${item.name}" onerror="this.parentElement.innerHTML='<div class=\'placeholder-img\'><i class=\'fas fa-utensils\'></i></div>'">` 
            : `<div class="placeholder-img"><i class="fas fa-utensils"></i></div>`;

        sectionHTML += `
            <div class="food-card" id="card-${safeId}" data-name="${item.name.toLowerCase()}">
                <div class="food-img-wrapper">${imageHTML}</div>
                <div class="food-info">
                    <h3 class="food-name"><span class="veg-mark"></span> ${item.name}</h3>
                    <div class="food-bottom">
                        <span class="food-price">₹${item.price}</span>
                        <div class="action-box">
                            <button class="btn-add" onclick="updateCart('${safeId}', '${item.name}', ${item.price}, 1)">ADD</button>
                            <div class="qty-control">
                                <button class="qty-btn" onclick="updateCart('${safeId}', '${item.name}', ${item.price}, -1)">-</button>
                                <span class="qty-count" id="qty-${safeId}">1</span>
                                <button class="qty-btn" onclick="updateCart('${safeId}', '${item.name}', ${item.price}, 1)">+</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });
    sectionHTML += `</div></div>`;
    menuContainer.innerHTML += sectionHTML;
});

// ------------------------------------------------------------
// 3. UI INTERACTIVE LOGIC
// ------------------------------------------------------------
function switchTab(targetId, clickedBtn) {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) searchInput.value = ''; 
    
    document.querySelectorAll('.food-card').forEach(c => c.style.display = 'block');
    document.querySelectorAll('.cat-title').forEach(h => h.style.display = 'flex');
    document.querySelectorAll('.category-section').forEach(p => p.classList.remove('active-panel'));
    
    document.getElementById(targetId).classList.add('active-panel');
    document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
    clickedBtn.classList.add('active');
    
    clickedBtn.scrollIntoView({ behavior: "smooth", inline: "center" });
    window.scrollTo({ top: 0, behavior: "smooth" });
}

// ------------------------------------------------------------
// 4. CART & NOTIFICATION SYSTEM
// ------------------------------------------------------------
function showToast(message, type = 'success') {
    const existing = document.querySelector('.pro-toast');
    if(existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = `pro-toast ${type}`;
    toast.innerHTML = message;
    document.body.appendChild(toast);

    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 2500);
}

function updateCart(id, name, price, change) {
    if (!cart[id]) cart[id] = { name, price, qty: 0 };
    
    let oldQty = cart[id].qty;
    cart[id].qty += change;

    const card = document.getElementById(`card-${id}`);
    const qtySpan = document.getElementById(`qty-${id}`);

    if (cart[id].qty > 0) {
        card.classList.add('in-cart');
        qtySpan.innerText = cart[id].qty;
        if(cart[id].qty > oldQty) showToast(`✨ <b>${name}</b> added!`);
        else showToast(`➖ <b>${name}</b> reduced.`, 'error');
    } else {
        card.classList.remove('in-cart');
        delete cart[id];
        showToast(`🗑️ <b>${name}</b> removed.`, 'error');
    }
    
    updateFloatingCart();
    localStorage.setItem('shivDosaCart', JSON.stringify(cart)); 
}

function updateFloatingCart() {
    const floatingCart = document.getElementById('floatingCart');
    let totalItems = 0, totalPrice = 0;

    for (let id in cart) {
        totalItems += cart[id].qty;
        totalPrice += (cart[id].qty * cart[id].price);
    }

    if (totalItems > 0) {
        document.getElementById('cartItemCount').innerText = `${totalItems} ITEM${totalItems > 1 ? 'S' : ''}`;
        document.getElementById('cartTotal').innerText = `₹${totalPrice}`;
        floatingCart.classList.add('visible');
    } else {
        floatingCart.classList.remove('visible');
    }
}

// ------------------------------------------------------------
// 5. CHECKOUT INTEGRATION
// ------------------------------------------------------------
function sendWhatsAppOrder() {
    const phone = "919898227677"; 
    const ownerUpiId = "paytmqr6n3niw@ptys"; 
    const orderId = "SCDH" + Math.floor(1000 + Math.random() * 9000);
    const orderType = document.getElementById('orderType')?.value || 'Takeaway';
    const numEmojis = ["1️⃣", "2️⃣", "3️⃣", "4️⃣", "5️⃣", "6️⃣", "7️⃣", "8️⃣", "9️⃣", "🔟"];

    let message = `🌟 *NEW ORDER | Shiv Chula* 🌟\n`;
    message += `🆔 *Order ID:* #${orderId}\n🛍️ *Type:* ${orderType}\n`;
    message += `-----------------------------------\n\n`;
    
    let total = 0, itemIndex = 0;
    for (let id in cart) {
        const item = cart[id];
        let emoji = itemIndex < 10 ? numEmojis[itemIndex] : "🔹";
        message += `${emoji} ${item.qty} x ${item.name} - ₹${item.qty * item.price}\n`;
        total += (item.qty * item.price);
        itemIndex++;
    }

    message += `\n💰 *TOTAL AMOUNT: ₹${total}*\n`;
    message += `-----------------------------------\n\n`;
    message += `💳 *Pay via UPI:* \nupi://pay?pa=${ownerUpiId}&pn=Shiv%20Chula%20Dosa%20Hub&am=${total}&cu=INR\n\n`;
    message += `⚠️ Please share payment SCREENSHOT 📸\nThank you! 🙏`;

    window.open(`https://api.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(message)}`, '_blank');

    // Reset after order
    cart = {};
    localStorage.removeItem('shivDosaCart');
    updateFloatingCart();
    document.querySelectorAll('.food-card').forEach(c => c.classList.remove('in-cart'));
}

window.onload = () => {
    let saved = localStorage.getItem('shivDosaCart');
    if(saved) {
        cart = JSON.parse(saved);
        for(let id in cart) {
            let card = document.getElementById(`card-${id}`);
            let qtySpan = document.getElementById(`qty-${id}`);
            if(card && qtySpan && cart[id].qty > 0) {
                card.classList.add('in-cart');
                qtySpan.innerText = cart[id].qty;
            }
        }
        updateFloatingCart();
    }
};