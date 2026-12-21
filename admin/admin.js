




if (typeof protectRoute === "function") {
    protectRoute("admin");
} else {
    
    const user = JSON.parse(localStorage.getItem("aura_currentUser"));
    if (!user || user.role !== "admin") {
        window.location.href = "../auth/login.html";
    }
}


function getProducts() { return JSON.parse(localStorage.getItem("aura_products")) || []; }
function setProducts(prods) { localStorage.setItem("aura_products", JSON.stringify(prods)); }
function getOrders() { return JSON.parse(localStorage.getItem("aura_orders")) || []; }
function setOrders(orders) { localStorage.setItem("aura_orders", JSON.stringify(orders)); }
function getUsers() { return JSON.parse(localStorage.getItem("aura_users")) || []; }
function setUsers(users) { localStorage.setItem("aura_users", JSON.stringify(users)); }
function getMessages() { return JSON.parse(localStorage.getItem("aura_messages")) || []; }
function setMessages(msgs) { localStorage.setItem("aura_messages", JSON.stringify(msgs)); }


function showAdminToast(message, type = "success") {
    let container = document.querySelector(".toast-container");
    if (!container) {
        container = document.createElement("div");
        container.className = "toast-container";
        document.body.appendChild(container);
    }
    const toast = document.createElement("div");
    toast.className = `toast-notification ${type === "error" ? "toast-error" : ""}`;
    toast.style.position = "fixed";
    toast.style.bottom = "20px";
    toast.style.right = "20px";
    toast.style.zIndex = "3000";
    toast.style.backgroundColor = type === "error" ? "var(--color-error)" : "var(--color-text-primary)";
    toast.style.color = "var(--color-bg-primary)";
    toast.style.padding = "12px 24px";
    toast.style.borderRadius = "var(--border-radius)";
    toast.style.boxShadow = "0 4px 12px rgba(0,0,0,0.15)";
    toast.style.display = "flex";
    toast.style.alignItems = "center";
    toast.style.gap = "8px";
    toast.style.border = "1px solid var(--color-gold)";
    
    let icon = `<iconify-icon icon="lucide:check-circle" style="color: var(--color-gold)"></iconify-icon>`;
    if (type === "error") {
        icon = `<iconify-icon icon="lucide:alert-circle" style="color: white"></iconify-icon>`;
    }
    
    toast.innerHTML = `${icon} <span>${message}</span>`;
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transition = "opacity 0.4s ease";
        setTimeout(() => toast.remove(), 400);
    }, 3000);
}


function setupAdminDashboard() {
    const metricsContainer = document.getElementById("admin-metrics-container");
    if (!metricsContainer) return; 

    const products = getProducts();
    const orders = getOrders();
    const users = getUsers();
    const messages = getMessages();

    
    const totalProducts = products.length;
    const totalUsers = users.length;
    const totalOrders = orders.length;
    const totalMessages = messages.length;
    
    
    const revenue = orders
        .filter(o => o.status !== "Cancelled")
        .reduce((sum, o) => sum + o.total, 0);

    
    const totalProductsEl = document.getElementById("metric-products");
    const totalUsersEl = document.getElementById("metric-users");
    const totalOrdersEl = document.getElementById("metric-orders");
    const totalMessagesEl = document.getElementById("metric-messages");
    const revenueEl = document.getElementById("metric-revenue");

    if (totalProductsEl) totalProductsEl.textContent = totalProducts;
    if (totalUsersEl) totalUsersEl.textContent = totalUsers;
    if (totalOrdersEl) totalOrdersEl.textContent = totalOrders;
    if (totalMessagesEl) totalMessagesEl.textContent = totalMessages;
    if (revenueEl) revenueEl.textContent = `Rs. ${parseInt(revenue).toLocaleString()}`;

    
    const recentOrdersBody = document.getElementById("recent-orders-table");
    if (recentOrdersBody) {
        recentOrdersBody.innerHTML = "";
        const recent = orders.slice(-5).reverse();
        if (recent.length === 0) {
            recentOrdersBody.innerHTML = `<tr><td colspan="5" class="text-center">No orders registered yet.</td></tr>`;
        } else {
            recent.forEach(order => {
                const tr = document.createElement("tr");
                tr.innerHTML = `
                    <td><strong>${order.id}</strong></td>
                    <td>${order.customerName}</td>
                    <td>Rs. ${parseInt(order.total).toLocaleString()}</td>
                    <td><span class="badge" style="background-color: ${getStatusColor(order.status)}; color: white;">${order.status}</span></td>
                    <td>${new Date(order.date).toLocaleDateString()}</td>
                `;
                recentOrdersBody.appendChild(tr);
            });
        }
    }

    
    const revenueCanvas = document.getElementById("revenueTrendChart");
    const categoryCanvas = document.getElementById("categoryShareChart");

    if (revenueCanvas && typeof Chart !== "undefined") {
        new Chart(revenueCanvas, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                    label: 'Revenue (Rs.)',
                    data: [1800000, 3200000, 2900000, 4800000, 5200000, revenue || 6500000],
                    borderColor: '#C5A880',
                    backgroundColor: 'rgba(197, 168, 128, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.3
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    y: { grid: { color: 'rgba(197, 168, 128, 0.05)' } },
                    x: { grid: { display: false } }
                }
            }
        });
    }

    if (categoryCanvas && typeof Chart !== "undefined") {
        
        const categories = ['Rings', 'Necklaces', 'Earrings', 'Bracelets', 'Watches'];
        const catCounts = { 'Rings': 0, 'Necklaces': 0, 'Earrings': 0, 'Bracelets': 0, 'Watches': 0 };
        
        products.forEach(p => {
            if (catCounts[p.category] !== undefined) {
                catCounts[p.category]++;
            }
        });

        new Chart(categoryCanvas, {
            type: 'doughnut',
            data: {
                labels: categories,
                datasets: [{
                    data: categories.map(c => catCounts[c]),
                    backgroundColor: ['#C5A880', '#8D9691', '#A98F65', '#D4AF37', '#1A1A1A'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { position: 'bottom' } }
            }
        });
    }
}

function getStatusColor(status) {
    switch (status) {
        case "Delivered": return "#4B7F52"; 
        case "Shipped": return "#C5A880";   
        case "Pending": return "#777777";   
        case "Cancelled": return "#B23B3B"; 
        default: return "#777777";
    }
}


let currentEditProductId = null;

function setupAdminProducts() {
    const productsBody = document.getElementById("admin-products-table");
    if (!productsBody) return;

    renderProductsList();

    const searchInp = document.getElementById("search-admin-products");
    if (searchInp) {
        searchInp.addEventListener("input", (e) => {
            const query = e.target.value.toLowerCase();
            renderProductsList(query);
        });
    }
}

function renderProductsList(query = "") {
    const productsBody = document.getElementById("admin-products-table");
    if (!productsBody) return;

    const products = getProducts();
    const filtered = products.filter(p => p.name.toLowerCase().includes(query) || p.category.toLowerCase().includes(query));

    productsBody.innerHTML = "";
    if (filtered.length === 0) {
        productsBody.innerHTML = `<tr><td colspan="8" class="text-center">No products matched search parameters.</td></tr>`;
        return;
    }

    filtered.forEach(product => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td><img src="${product.image}" style="width: 45px; height: 45px; border-radius: var(--border-radius); object-fit: cover; border: 1px solid var(--color-border);"></td>
            <td><strong>${product.name}</strong></td>
            <td><span class="badge badge-gold">${product.category}</span></td>
            <td>Rs. ${parseInt(product.price).toLocaleString()}</td>
            <td>
                ${product.stock <= 0 
                    ? `<span style="color: var(--color-error); font-weight: 600;">Out of Stock</span>` 
                    : (product.stock < 10 
                        ? `<span style="color: #d97706; font-weight: 600;">${product.stock} (Low)</span>` 
                        : `<span>${product.stock}</span>`)}
            </td>
            <td>★ ${parseFloat(product.rating || 5.0).toFixed(1)}</td>
            <td>${product.tag || 'Standard'}</td>
            <td>
                <div class="actions-cell">
                    <button class="btn btn-secondary btn-small" onclick="openEditProductModal('${product.id}')">Edit</button>
                    <button class="btn btn-danger btn-small" onclick="deleteProduct('${product.id}')">Delete</button>
                </div>
            </td>
        `;
        productsBody.appendChild(tr);
    });
}

function openAddProductModal() {
    currentEditProductId = null;
    document.getElementById("modal-product-title").textContent = "Add Jewelry Piece";
    document.getElementById("product-form").reset();
    
    document.getElementById("product-modal").classList.add("open");
    const overlay = document.getElementById("modal-overlay");
    if (overlay) {
        overlay.classList.add("active");
        overlay.onclick = closeProductModal;
    }
}

function openEditProductModal(productId) {
    currentEditProductId = productId;
    const products = getProducts();
    const product = products.find(p => p.id === productId);
    if (!product) return;

    document.getElementById("modal-product-title").textContent = "Edit Jewelry Piece Details";
    
    
    document.getElementById("prod-name").value = product.name;
    document.getElementById("prod-category").value = product.category;
    document.getElementById("prod-price").value = product.price;
    document.getElementById("prod-stock").value = product.stock !== undefined ? product.stock : 10;
    document.getElementById("prod-image").value = product.image;
    document.getElementById("prod-desc").value = product.description;
    document.getElementById("prod-materials").value = (product.materials || []).join(", ");
    document.getElementById("prod-tag").value = product.tag || "";
    document.getElementById("prod-featured").checked = product.featured || false;
    document.getElementById("prod-diamond").checked = product.isDiamond || false;
    document.getElementById("prod-gold").checked = product.isGold || false;
    document.getElementById("prod-bridal").checked = product.isBridal || false;

    document.getElementById("product-modal").classList.add("open");
    const overlay = document.getElementById("modal-overlay");
    if (overlay) {
        overlay.classList.add("active");
        overlay.onclick = closeProductModal;
    }
}

function closeProductModal() {
    document.getElementById("product-modal").classList.remove("open");
    document.getElementById("modal-overlay").classList.remove("active");
}

function saveProductSubmit() {
    const name = document.getElementById("prod-name").value.trim();
    const category = document.getElementById("prod-category").value;
    const price = parseFloat(document.getElementById("prod-price").value) || 0;
    const stock = parseInt(document.getElementById("prod-stock").value) || 0;
    const image = document.getElementById("prod-image").value.trim();
    const desc = document.getElementById("prod-desc").value.trim();
    const materialsStr = document.getElementById("prod-materials").value;
    const tag = document.getElementById("prod-tag").value.trim();
    const featured = document.getElementById("prod-featured").checked;
    const isDiamond = document.getElementById("prod-diamond").checked;
    const isGold = document.getElementById("prod-gold").checked;
    const isBridal = document.getElementById("prod-bridal").checked;

    const materials = materialsStr.split(",").map(m => m.trim()).filter(m => m.length > 0);

    const products = getProducts();

    if (currentEditProductId) {
        
        const idx = products.findIndex(p => p.id === currentEditProductId);
        if (idx > -1) {
            products[idx] = {
                ...products[idx],
                name, category, price, stock, image, description: desc, materials, tag, featured, isDiamond, isGold, isBridal
            };
            setProducts(products);
            showAdminToast("Jewelry piece updated successfully!", "success");
        }
    } else {
        
        const newProduct = {
            id: "p" + (products.length + 1) + "-" + Math.floor(Math.random() * 900 + 100),
            name, category, price, stock, image, description: desc, materials, tag, featured, isDiamond, isGold, isBridal,
            rating: 5.0, reviews: 1
        };
        products.push(newProduct);
        setProducts(products);
        showAdminToast("New jewelry piece registered in catalog!", "success");
    }

    closeProductModal();
    renderProductsList();
}

function deleteProduct(productId) {
    showDeleteConfirmModal("Are you sure you want to delete this jewelry piece? This action cannot be reversed.", () => {
        let products = getProducts();
        products = products.filter(p => p.id !== productId);
        setProducts(products);
        showAdminToast("Jewelry piece deleted.", "success");
        renderProductsList();
    });
}


function setupAdminOrders() {
    const ordersBody = document.getElementById("admin-orders-table");
    if (!ordersBody) return;

    renderOrdersList();

    const searchInp = document.getElementById("search-admin-orders");
    if (searchInp) {
        searchInp.addEventListener("input", (e) => {
            const query = e.target.value.toLowerCase();
            renderOrdersList(query);
        });
    }
}

function renderOrdersList(query = "") {
    const ordersBody = document.getElementById("admin-orders-table");
    if (!ordersBody) return;

    const orders = getOrders();
    const filtered = orders.filter(o => o.id.toLowerCase().includes(query) || o.customerName.toLowerCase().includes(query) || o.status.toLowerCase().includes(query));

    ordersBody.innerHTML = "";
    if (filtered.length === 0) {
        ordersBody.innerHTML = `<tr><td colspan="6" class="text-center">No orders found matching search criteria.</td></tr>`;
        return;
    }

    filtered.forEach(order => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td><strong>${order.id}</strong></td>
            <td>${order.customerName}</td>
            <td>Rs. ${parseInt(order.total).toLocaleString()}</td>
            <td>
                <select onchange="updateOrderStatus('${order.id}', this.value)" style="border: 1px solid var(--color-border); padding: 6px; font-size: 0.85rem; border-radius: var(--border-radius); background-color: var(--color-bg-primary); color: var(--color-text-primary);">
                    <option value="Pending" ${order.status === 'Pending' ? 'selected' : ''}>Pending</option>
                    <option value="Shipped" ${order.status === 'Shipped' ? 'selected' : ''}>Shipped</option>
                    <option value="Delivered" ${order.status === 'Delivered' ? 'selected' : ''}>Delivered</option>
                    <option value="Cancelled" ${order.status === 'Cancelled' ? 'selected' : ''}>Cancelled</option>
                </select>
            </td>
            <td>${new Date(order.date).toLocaleDateString()}</td>
            <td>
                <button class="btn btn-secondary btn-small" onclick="viewOrderDetails('${order.id}')">View Details</button>
            </td>
        `;
        ordersBody.appendChild(tr);
    });
}

function updateOrderStatus(orderId, newStatus) {
    const orders = getOrders();
    const idx = orders.findIndex(o => o.id === orderId);
    if (idx > -1) {
        orders[idx].status = newStatus;
        setOrders(orders);
        showAdminToast(`Order ${orderId} status set to ${newStatus}`, "success");
    }
}

function viewOrderDetails(orderId) {
    const orders = getOrders();
    const order = orders.find(o => o.id === orderId);
    if (!order) return;

    let modal = document.getElementById("order-details-modal");
    let overlay = document.getElementById("modal-overlay");

    if (!modal) {
        modal = document.createElement("div");
        modal.id = "order-details-modal";
        modal.className = "modal product-modal-container";
        document.body.appendChild(modal);
    }

    let itemsHtml = "";
    order.items.forEach(item => {
        itemsHtml += `
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px 0; border-bottom: 1px solid var(--color-border);">
                <div style="display: flex; align-items: center; gap: 12px;">
                    <img src="${item.image}" style="width: 40px; height: 40px; border-radius: var(--border-radius); object-fit: cover; border: 1px solid var(--color-border);">
                    <div>
                        <strong>${item.name}</strong><br>
                        <span style="font-size:0.75rem; color:var(--color-text-muted);">Qty: ${item.quantity} x Rs. ${parseInt(item.price).toLocaleString()}</span>
                    </div>
                </div>
                <strong>Rs. ${parseInt(item.quantity * item.price).toLocaleString()}</strong>
            </div>
        `;
    });

    modal.innerHTML = `
        <div class="drawer-header">
            <h3 class="drawer-title">Order Items: ${order.id}</h3>
            <button class="btn-icon" onclick="closeOrderDetailsModal()"><iconify-icon icon="lucide:x"></iconify-icon></button>
        </div>
        <div class="modal-body">
            <div style="margin-bottom: 20px; font-size: 0.85rem; line-height: 1.6; border-bottom: 1px solid var(--color-border); padding-bottom: 15px;">
                <strong>Client Name:</strong> ${order.customerName}<br>
                <strong>Date Placed:</strong> ${new Date(order.date).toLocaleString()}<br>
                <strong>Private Shipping Address:</strong> ${order.shippingAddress}
            </div>
            <div>
                <h4 style="margin-bottom: 10px; border-bottom: 1.5px solid var(--color-gold); padding-bottom: 4px; font-size: 0.9rem; text-transform: uppercase;">Items Purchased</h4>
                ${itemsHtml}
            </div>
            <div style="display: flex; justify-content: space-between; font-size: 1.1rem; margin-top: 20px; border-top: 1px solid var(--color-border); padding-top: 15px;">
                <strong>Estimated Suite Total:</strong>
                <strong style="color: var(--color-gold);">Rs. ${parseInt(order.total).toLocaleString()}</strong>
            </div>
        </div>
    `;

    modal.classList.add("open");
    overlay.classList.add("active");
    overlay.onclick = closeOrderDetailsModal;
}

function closeOrderDetailsModal() {
    const modal = document.getElementById("order-details-modal");
    const overlay = document.getElementById("modal-overlay");
    if (modal) modal.classList.remove("open");
    if (overlay) overlay.classList.remove("active");
}


function setupAdminUsers() {
    const usersBody = document.getElementById("admin-users-table");
    if (!usersBody) return;

    renderUsersList();
}

function renderUsersList() {
    const usersBody = document.getElementById("admin-users-table");
    if (!usersBody) return;

    const users = getUsers();
    usersBody.innerHTML = "";

    users.forEach(user => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td><strong>${user.name}</strong></td>
            <td>${user.email}</td>
            <td>
                <select onchange="updateUserRole('${user.id}', this.value)" style="border: 1px solid var(--color-border); padding: 6px; font-size: 0.85rem; border-radius: var(--border-radius); background-color: var(--color-bg-primary); color: var(--color-text-primary);">
                    <option value="customer" ${user.role === 'customer' ? 'selected' : ''}>Customer</option>
                    <option value="admin" ${user.role === 'admin' ? 'selected' : ''}>Admin</option>
                </select>
            </td>
            <td>${new Date(user.date).toLocaleDateString()}</td>
            <td>
                <button class="btn btn-danger btn-small" onclick="deleteUser('${user.id}')" ${user.email === 'admin@aurafine.com' ? 'disabled style="opacity: 0.4; cursor: not-allowed;"' : ''}>Delete</button>
            </td>
        `;
        usersBody.appendChild(tr);
    });
}

function updateUserRole(userId, newRole) {
    const users = getUsers();
    const idx = users.findIndex(u => u.id === userId);
    if (idx > -1) {
        users[idx].role = newRole;
        setUsers(users);
        showAdminToast(`User role set to ${newRole}`, "success");
    }
}

function deleteUser(userId) {
    showDeleteConfirmModal("Are you sure you want to delete this customer account? This cannot be undone.", () => {
        let users = getUsers();
        users = users.filter(u => u.id !== userId);
        setUsers(users);
        showAdminToast("Customer account deleted.", "success");
        renderUsersList();
    });
}


function setupAdminMessages() {
    const msgsBody = document.getElementById("admin-messages-table");
    if (!msgsBody) return;

    renderMessagesList();
}

function renderMessagesList() {
    const msgsBody = document.getElementById("admin-messages-table");
    if (!msgsBody) return;

    const messages = getMessages();
    msgsBody.innerHTML = "";

    if (messages.length === 0) {
        msgsBody.innerHTML = `<tr><td colspan="5" class="text-center">Your private client care inbox is empty.</td></tr>`;
        return;
    }

    messages.slice().reverse().forEach(msg => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td><strong>${msg.name}</strong><br><span style="font-size:0.75rem; color:var(--color-text-muted);">${msg.email}</span></td>
            <td><strong>${msg.subject || 'Private Viewing Request'}</strong></td>
            <td style="max-width: 250px; text-overflow:ellipsis; overflow:hidden; white-space:nowrap;">${msg.message}</td>
            <td>${new Date(msg.date).toLocaleDateString()}</td>
            <td>
                <div class="actions-cell">
                    <button class="btn btn-secondary btn-small" onclick="viewMessageModal('${msg.id}')">Read</button>
                    <button class="btn btn-danger btn-small" onclick="deleteMessage('${msg.id}')">Delete</button>
                </div>
            </td>
        `;
        msgsBody.appendChild(tr);
    });
}

function viewMessageModal(msgId) {
    const messages = getMessages();
    const msg = messages.find(m => m.id === msgId);
    if (!msg) return;

    let modal = document.getElementById("message-detail-modal");
    let overlay = document.getElementById("modal-overlay");

    if (!modal) {
        modal = document.createElement("div");
        modal.id = "message-detail-modal";
        modal.className = "modal product-modal-container";
        document.body.appendChild(modal);
    }

    modal.innerHTML = `
        <div class="drawer-header">
            <h3 class="drawer-title">Subject: ${msg.subject || 'Bespoke Consultation Appointment'}</h3>
            <button class="btn-icon" onclick="closeMessageModal()"><iconify-icon icon="lucide:x"></iconify-icon></button>
        </div>
        <div class="modal-body">
            <div style="margin-bottom: 20px; font-size: 0.85rem; line-height: 1.6; border-bottom: 1px solid var(--color-border); padding-bottom: 15px;">
                <strong>From:</strong> ${msg.name} (${msg.email})<br>
                ${msg.phone ? `<strong>Phone:</strong> ${msg.phone}<br>` : ''}
                <strong>Date Logged:</strong> ${new Date(msg.date).toLocaleString()}
            </div>
            <div style="padding: 15px; background-color: var(--color-bg-primary); border-left: 3px solid var(--color-gold); font-style: italic; white-space: pre-wrap; font-size: 0.9rem;">${msg.message}</div>
        </div>
    `;

    modal.classList.add("open");
    overlay.classList.add("active");
    overlay.onclick = closeMessageModal;
}

function closeMessageModal() {
    const modal = document.getElementById("message-detail-modal");
    const overlay = document.getElementById("modal-overlay");
    if (modal) modal.classList.remove("open");
    if (overlay) overlay.classList.remove("active");
}

function deleteMessage(msgId) {
    showDeleteConfirmModal("Are you sure you want to delete this message inbox log? This cannot be undone.", () => {
        let messages = getMessages();
        messages = messages.filter(m => m.id !== msgId);
        setMessages(messages);
        showAdminToast("Message log deleted.", "success");
        renderMessagesList();
    });
}


function handleAdminLogout() {
    localStorage.removeItem("aura_currentUser");
    showAdminToast("Logged out successfully.", "success");
    setTimeout(() => {
        window.location.href = "../auth/login.html";
    }, 1000);
}


function showDeleteConfirmModal(text, onConfirm) {
    let modal = document.getElementById("delete-confirm-modal");
    let overlay = document.getElementById("modal-overlay");
    
    if (!overlay) {
        overlay = document.createElement("div");
        overlay.id = "modal-overlay";
        overlay.className = "modal-overlay";
        document.body.appendChild(overlay);
    }
    
    if (!modal) {
        modal = document.createElement("div");
        modal.id = "delete-confirm-modal";
        modal.className = "modal";
        modal.style.width = "400px";
        modal.style.maxWidth = "95%";
        modal.innerHTML = `
            <div class="drawer-header" style="border-bottom: none;">
                <h3 class="drawer-title" style="color: var(--color-error); display: flex; align-items: center; gap: 8px;">
                    <iconify-icon icon="lucide:alert-triangle" style="font-size: 1.5rem;"></iconify-icon>
                    Confirm Delete
                </h3>
                <button class="btn-icon" onclick="closeDeleteConfirmModal()"><iconify-icon icon="lucide:x"></iconify-icon></button>
            </div>
            <div class="modal-body" style="padding: 0 24px 24px 24px; text-align: center;">
                <p style="margin-bottom: 20px; font-size: 0.9rem; color: var(--color-text-secondary);" id="delete-confirm-text"></p>
                <div style="display: flex; gap: 10px; justify-content: center;">
                    <button class="btn btn-secondary btn-small" onclick="closeDeleteConfirmModal()">Cancel</button>
                    <button class="btn btn-primary btn-small" id="delete-confirm-btn" style="background-color: var(--color-error); border-color: var(--color-error); color: white;">Delete</button>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
    }
    
    document.getElementById("delete-confirm-text").textContent = text;
    
    const confirmBtn = document.getElementById("delete-confirm-btn");
    const newConfirmBtn = confirmBtn.cloneNode(true);
    confirmBtn.parentNode.replaceChild(newConfirmBtn, confirmBtn);
    
    newConfirmBtn.addEventListener("click", () => {
        onConfirm();
        closeDeleteConfirmModal();
    });
    
    modal.classList.add("open");
    overlay.classList.add("active");
    overlay.onclick = closeDeleteConfirmModal;
}

function closeDeleteConfirmModal() {
    const modal = document.getElementById("delete-confirm-modal");
    const overlay = document.getElementById("modal-overlay");
    if (modal) modal.classList.remove("open");
    if (overlay) overlay.classList.remove("active");
}


function initAdminMobileResponsive() {
    const adminHeader = document.querySelector(".admin-header");
    if (!adminHeader) return;

    
    const menuBtn = document.createElement("button");
    menuBtn.className = "btn-icon admin-mobile-menu-btn";
    menuBtn.innerHTML = `<iconify-icon icon="lucide:menu"></iconify-icon>`;
    menuBtn.style.marginRight = "10px";
    menuBtn.style.display = "none"; 
    adminHeader.prepend(menuBtn);

    
    const sidebar = document.querySelector(".admin-sidebar");
    if (sidebar) {
        let sidebarOverlay = document.getElementById("admin-sidebar-overlay");
        if (!sidebarOverlay) {
            sidebarOverlay = document.createElement("div");
            sidebarOverlay.id = "admin-sidebar-overlay";
            sidebarOverlay.className = "modal-overlay";
            document.body.appendChild(sidebarOverlay);
        }

        menuBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            sidebar.classList.toggle("open");
            sidebarOverlay.classList.toggle("active");
        });

        sidebarOverlay.addEventListener("click", () => {
            sidebar.classList.remove("open");
            sidebarOverlay.classList.remove("active");
        });

        
        sidebar.querySelectorAll(".admin-nav-link, button").forEach(link => {
            link.addEventListener("click", () => {
                sidebar.classList.remove("open");
                sidebarOverlay.classList.remove("active");
            });
        });
    }
}


document.addEventListener("DOMContentLoaded", () => {
    setupAdminDashboard();
    setupAdminProducts();
    setupAdminOrders();
    setupAdminUsers();
    setupAdminMessages();

    
    updateAdminUserBadge();

    initAdminMobileResponsive();
});


function updateAdminUserBadge() {
    const badgeContainer = document.querySelector(".admin-user-badge");
    if (!badgeContainer) return;

    const user = JSON.parse(localStorage.getItem("aura_currentUser"));
    if (!user) return;

    const badgeName = document.getElementById("admin-user-name");
    if (badgeName) {
        badgeName.textContent = user.name;
    }

    
    const existingAvatar = badgeContainer.querySelector(".admin-user-avatar, .account-avatar-img");
    if (existingAvatar) {
        existingAvatar.remove();
    }

    if (user.image) {
        const img = document.createElement("img");
        img.src = user.image;
        img.className = "admin-user-avatar";
        img.alt = "Admin profile";
        badgeContainer.appendChild(img);
    } else {
        
        const initials = user.name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2);
        const avatarDiv = document.createElement("div");
        avatarDiv.className = "account-avatar-img admin-user-avatar";
        avatarDiv.style.width = "38px";
        avatarDiv.style.height = "38px";
        avatarDiv.style.borderRadius = "50%";
        avatarDiv.style.display = "flex";
        avatarDiv.style.alignItems = "center";
        avatarDiv.style.justifyContent = "center";
        avatarDiv.style.backgroundColor = "var(--color-gold)";
        avatarDiv.style.color = "#111111";
        avatarDiv.style.fontWeight = "600";
        avatarDiv.style.fontSize = "0.85rem";
        avatarDiv.style.border = "1.5px solid var(--color-gold)";
        avatarDiv.textContent = initials;
        badgeContainer.appendChild(avatarDiv);
    }
}


window.openAddProductModal = openAddProductModal;
window.closeProductModal = closeProductModal;
window.saveProductSubmit = saveProductSubmit;
window.deleteProduct = deleteProduct;
window.openEditProductModal = openEditProductModal;
window.updateOrderStatus = updateOrderStatus;
window.viewOrderDetails = viewOrderDetails;
window.closeOrderDetailsModal = closeOrderDetailsModal;
window.updateUserRole = updateUserRole;
window.deleteUser = deleteUser;
window.viewMessageModal = viewMessageModal;
window.closeMessageModal = closeMessageModal;
window.deleteMessage = deleteMessage;
window.handleAdminLogout = handleAdminLogout;
window.closeDeleteConfirmModal = closeDeleteConfirmModal;
