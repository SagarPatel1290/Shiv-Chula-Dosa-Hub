/**
 * ============================================================================
 * SHIV CHULA DOSA HUB - MAIN APP LOGIC
 * Description: Dynamic UI rendering, Shopping Cart, and WhatsApp Order Integration
 * Developer: Sagar Patel / https://github.com/SagarPatel1290
 * ============================================================================
 */

// ----------------------------------------------------------------------------
// 1. MENU DATA CONFIGURATION
// ----------------------------------------------------------------------------
const menuData = [
    {
        category: "Plain Paper", 
        id: "plain-paper",
        items: [
            { name: "Baby Paper",            price: 60,   image: "photo1.png" }, 
            { name: "Paper",                 price: 60,   image: "photo2.png" }, 
            { name: "Nylon Paper",           price: 70,   image: "photo3.png" }, 
            { name: "Onion Paper",           price: 80,   image: "photo4.png" }, 
            { name: "Chocolate Paper",       price: 80,   image: "photo5.png" }, 
            { name: "Schezwan Paper",        price: 70,   image: "photo6.png" },
            { name: "Paneer Schezwan",       price: 80,   image: "photo7.png" }, 
            { name: "Cheese Schezwan Paper", price: 110,  image: "photo8.png" }, 
            { name: "Garlic Paper",          price: 70,   image: "photo9.png" }, 
            { name: "Cheese Garlic",         price: 100,  image: "photo10.png" }, 
            { name: "Paneer Paper",          price: 70,   image: "photo11.png" }, 
            { name: "Cheese Paper",          price: 100,  image: "photo12.png" }
        ]
    },
    {
        category: "Masala Dosa", 
        id: "masala-dosa",
        items: [
            { name: "Masala",                 price: 100,  image: "photo13.png" }, 
            { name: "Paneer Masala",          price: 120,  image: "photo14.png" }, 
            { name: "Cheese Masala",          price: 140,  image: "photo15.png" }, 
            { name: "Gwalior Masala",         price: 150,  image: "photo16.png" }, 
            { name: "Cheese Gwalior Masala",  price: 180,  image: "photo17.png" }, 
            { name: "Paneer Cheese Masala",   price: 150,  image: "photo18.png" },
            { name: "Schezwan Masala",        price: 120,  image: "photo19.png" }, 
            { name: "Cheese Schezwan Masala", price: 150,  image: "photo20.png" }, 
            { name: "Paneer Schezwan Masala", price: 140,  image: "photo21.png" }, 
            { name: "Garlic Masala",          price: 120,  image: "photo22.png" }, 
            { name: "Cheese Garlic Masala",   price: 150,  image: "photo23.png" }, 
            { name: "Onion Masala",           price: 120,  image: "photo24.png" }
        ]
    },
    {
        category: "Maisoor Dosa", 
        id: "maisoor-dosa",
        items: [
            { name: "Maisoor (Surti Bhaji)",  price: 120,  image: "photo25.png" }, 
            { name: "Garlic Maisoor",         price: 130,  image: "photo26.png" }, 
            { name: "Cheese Garlic Maisoor",  price: 170,  image: "photo27.png" }, 
            { name: "Paneer Maisoor",         price: 140,  image: "photo28.png" }, 
            { name: "Cheese Maisoor",         price: 160,  image: "photo29.png" }, 
            { name: "Paneer Cheese Maisoor",  price: 170,  image: "photo30.png" },
            { name: "Special Matka Dosa",     price: 300,  image: "photo31.png" }, 
            { name: "Special Gotala",         price: 230,  image: "photo32.png" }
        ]
    },
    {
        category: "Fancy Dosa", 
        id: "fancy-dosa",
        items: [
            { name: "Jeeni Roll",             price: 180,  image: "photo33.png" }, 
            { name: "Raja Rani",              price: 180,  image: "photo34.png" }, 
            { name: "Spring Roll",            price: 180,  image: "photo35.png" }, 
            { name: "Paneer Chilly",          price: 180,  image: "photo36.png" }, 
            { name: "Cheese Chilly",          price: 190,  image: "photo37.png" }, 
            { name: "Dilkhush",               price: 180,  image: "photo38.png" },
            { name: "Chinese",                price: 160,  image: "photo39.png" }, 
            { name: "Pizza",                  price: 240,  image: "photo40.png" }, 
            { name: "Hyderabadi",             price: 180,  image: "photo41.png" }, 
            { name: "Burj Khalifa",           price: 300,  image: "photo42.png" },
            { name: "Special Rajawadi",       price: 250,  image: "photo43.png" }
        ]
    }
];

// Global Cart Object
let cart = {}; 

// ----------------------------------------------------------------------------
// 2. DYNAMIC UI RENDERING
// ----------------------------------------------------------------------------
const navContainer = document.getElementById('navContainer');
const menuContainer = document.getElementById('menuContainer');

// Initialize Menu
menuData.forEach((section, index) => {
    
    // Render Category Navigation Tabs
    const navBtn = document.createElement('button');
    navBtn.className = `cat-btn ${index === 0 ? 'active' : ''}`;
    navBtn.innerText = section.category;
    navBtn.onclick = () => switchTab(section.id, navBtn);
    navContainer.appendChild(navBtn);

    // Render Menu Grids & Items
    let sectionHTML = `
        <div id="${section.id}" class="category-section ${index === 0 ? 'active-panel' : ''}">
            <h2 class="cat-title">${section.category} <span>${section.items.length} items</span></h2>
            <div class="grid-layout">
    `;

    section.items.forEach(item => {
        const safeId = item.name.replace(/\s+/g, '-').toLowerCase();
        
        // Fallback to placeholder icon if image is missing or fails to load
        const imageHTML = item.image && item.image !== "" 
            ? `<img src="${item.image}" class="food-img" alt="${item.name}" onerror="this.style.display='none'">` 
            : `<div class="placeholder-img"><i class="fas fa-utensils"></i></div>`;

        sectionHTML += `
            <div class="food-card" id="card-${safeId}" data-name="${item.name.toLowerCase()}">
                <div class="food-img-wrapper">
                    ${imageHTML}
                </div>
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

// ----------------------------------------------------------------------------
// 3. TAB SWITCHING & SEARCH LOGIC
// ----------------------------------------------------------------------------

/**
 * Handles category tab switching and resets search context
 */
function switchTab(targetId, clickedBtn) {
    // Reset search input to prevent layout conflicts
    const searchInput = document.getElementById('searchInput');
    if (searchInput) searchInput.value = ''; 
    
    document.querySelectorAll('.food-card').forEach(c => c.style.display = 'block');
    document.querySelectorAll('.cat-title').forEach(h => h.style.display = 'flex');

    // Hide all panels and display the targeted category panel
    document.querySelectorAll('.category-section').forEach(panel => panel.classList.remove('active-panel'));
    const targetPanel = document.getElementById(targetId);
    targetPanel.classList.add('active-panel');

    // Update active state on navigation buttons
    document.querySelectorAll('.cat-btn').forEach(btn => btn.classList.remove('active'));
    clickedBtn.classList.add('active');
    
    // Smoothly scroll the navigation bar to center the active tab
    clickedBtn.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });

    // Reset window and container scroll position to top
    window.scrollTo({ top: 0, behavior: "smooth" });
    targetPanel.scrollTop = 0;
    
    const menuContainerElement = document.getElementById('menuContainer');
    if (menuContainerElement) menuContainerElement.scrollTop = 0;
}

// ----------------------------------------------------------------------------
// 4. CART LOGIC & NOTIFICATIONS
// ----------------------------------------------------------------------------

/**
 * Displays a temporary toast notification for user feedback
 */
function showToast(message, type = 'success') {
    const existingToast = document.querySelector('.pro-toast');
    if(existingToast) existingToast.remove();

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

/**
 * Adds, updates, or removes items from the global cart object
 */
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

/**
 * Updates the floating checkout UI based on current cart state
 */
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
        // Hide the floating cart when empty
        floatingCart.classList.remove('visible');
        
        // Delay resetting text values to allow the transition animation to complete smoothly
        setTimeout(() => {
            document.getElementById('cartItemCount').innerText = `0 ITEMS`;
            document.getElementById('cartTotal').innerText = `₹0`;
        }, 400);
    }
}

// Restore cart from LocalStorage on page load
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

// ----------------------------------------------------------------------------
// 5. WHATSAPP CHECKOUT & UPI PAYMENT INTEGRATION
// ----------------------------------------------------------------------------

/**
 * Formats the cart data into a WhatsApp message and redirects the user
 */
function sendWhatsAppOrder() {
    const phone = "919898227677"; 
    const ownerUpiId = "paytmqr6n3niw@ptys"; 
    const ownerName = "Shiv Chula Dosa Hub";
    
    const orderId = "SCDH" + Math.floor(1000 + Math.random() * 9000);
    const dateStr = new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
    
    const orderTypeElement = document.getElementById('orderType');
    const orderType = orderTypeElement ? orderTypeElement.value : 'Direct Order';

    // Unicode Emoji Numbers for robust cross-device support
    const numEmojis = ["1️⃣", "2️⃣", "3️⃣", "4️⃣", "5️⃣", "6️⃣", "7️⃣", "8️⃣", "9️⃣", "🔟"];

    let message = `🌟 *NEW ORDER | Shiv Chula* 🌟\n`;
    message += `-----------------------------------\n`;
    message += `🆔 *Order ID:* #${orderId}\n`;
    message += `🛍️ *Type:* ${orderType}\n`;
    message += `⏰ *Time:* ${dateStr}\n`;
    message += `-----------------------------------\n\n`;
    
    let total = 0;
    let itemIndex = 0;
    
    for (let id in cart) {
        const item = cart[id];
        
        let currentNumEmoji = itemIndex < 10 ? numEmojis[itemIndex] : "🔹";
        
        message += `${currentNumEmoji} ${item.qty} x ${item.name} - ₹${item.qty * item.price}\n`;
        total += (item.qty * item.price);
        itemIndex++;
    }

    message += `\n-----------------------------------\n`;
    message += `💰 *TOTAL AMOUNT: ₹${total}*\n`;
    message += `-----------------------------------\n`;

    message += `\n\n\n👇 *PAYMENT DETAILS BELOW* 👇\n\n\n`;

    const encodedName = encodeURIComponent(ownerName);
    const upiLink = `upi://pay?pa=${ownerUpiId}&pn=${encodedName}&am=${total}&cu=INR`;
    
    message += `💳 *Pay Directly via UPI:* \n`;
    message += `Click the link below to pay ₹${total}:\n`;
    message += `${upiLink}\n\n`;
    
    message += `⚠️ *IMPORTANT:* Please share a SCREENSHOT 📸 of your payment here so we can confirm and prepare your order instantly.\n\n`;
    
    message += `Thank you! 🙏😊`;

    const finalEncodedMessage = encodeURIComponent(message);
    
    // Clear cart data post-checkout
    cart = {};
    localStorage.removeItem('shivDosaCart');
    updateFloatingCart();
    document.querySelectorAll('.food-card').forEach(c => c.classList.remove('in-cart'));

    // Use the official WhatsApp API for reliable cross-device URL handling
    window.open(`https://api.whatsapp.com/send?phone=${phone}&text=${finalEncodedMessage}`, '_blank');
}