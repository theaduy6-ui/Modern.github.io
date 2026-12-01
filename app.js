const content = document.querySelector(".content");
let dashboardMarkup = null;

const read = key => JSON.parse(localStorage.getItem(key) || "[]");
const write = (key, value) => localStorage.setItem(key, JSON.stringify(value));
const escapeHtml = value => String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[char]);

function page(title, subtitle, button = "") {
    return `<div class="welcome-card management-header"><div><h2>${escapeHtml(title)}</h2><p>${escapeHtml(subtitle)}</p></div>${button}</div>`;
}

function modal(title, fields, values, save) {
    const backdrop = document.createElement("div");
    backdrop.className = "modal-backdrop";
    backdrop.innerHTML = `<div class="modal"><div class="card-header"><h3>${escapeHtml(title)}</h3><button type="button" class="modal-close">×</button></div><form class="modal-form">${fields.map(field => `<label>${escapeHtml(field.label)}${field.options ? `<select name="${field.name}">${field.options.map(option => `<option ${values[field.name] === option ? "selected" : ""}>${escapeHtml(option)}</option>`).join("")}</select>` : `<input name="${field.name}" type="${field.type || "text"}" value="${escapeHtml(values[field.name] || "")}" ${field.required ? "required" : ""}>`}</label>`).join("")}<button class="primary-btn" type="submit">Save</button></form></div>`;
    document.body.appendChild(backdrop);
    backdrop.querySelector(".modal-close").onclick = () => backdrop.remove();
    backdrop.onclick = event => { if (event.target === backdrop) backdrop.remove(); };
    backdrop.querySelector("form").onsubmit = event => {
        event.preventDefault();
        save(Object.fromEntries(new FormData(event.currentTarget)));
        backdrop.remove();
    };
}

function customers() {
    const users = read("users");
    content.innerHTML = page("Customers", "Manage customer accounts and access", `<button class="primary-btn" id="addCustomer">+ Add Customer</button>`) +
        `<div class="card management-card"><div class="table-tools"><input id="customerSearch" class="management-search" placeholder="Search customers..."><select id="roleFilter"><option value="">All roles</option><option>Admin</option><option>Manager</option><option>Staff</option></select><select id="statusFilter"><option value="">All statuses</option><option>Active</option><option>Inactive</option></select></div><div class="table-wrapper"><table><thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Status</th><th>Actions</th></tr></thead><tbody id="customerRows">${users.map(user => `<tr data-search="${escapeHtml(`${user.name} ${user.email}`.toLowerCase())}" data-role="${escapeHtml(user.role)}" data-status="${escapeHtml(user.status)}"><td><strong>${escapeHtml(user.name)}</strong></td><td>${escapeHtml(user.email)}</td><td>${escapeHtml(user.role)}</td><td><span class="status ${user.status === "Active" ? "completed" : "cancelled"}">${escapeHtml(user.status)}</span></td><td><button class="table-action edit-user" data-id="${user.id}">Edit</button><button class="table-action delete delete-user" data-id="${user.id}">Delete</button></td></tr>`).join("")}</tbody></table></div></div>`;

    const filter = () => document.querySelectorAll("#customerRows tr").forEach(row => {
        const query = document.getElementById("customerSearch").value.toLowerCase();
        row.style.display = row.dataset.search.includes(query) && (!document.getElementById("roleFilter").value || row.dataset.role === document.getElementById("roleFilter").value) && (!document.getElementById("statusFilter").value || row.dataset.status === document.getElementById("statusFilter").value) ? "" : "none";
    });
    ["customerSearch", "roleFilter", "statusFilter"].forEach(id => document.getElementById(id).addEventListener(id === "customerSearch" ? "input" : "change", filter));
    const fields = [{ name: "name", label: "Name", required: true }, { name: "email", label: "Email", type: "email", required: true }, { name: "role", label: "Role", options: ["Admin", "Manager", "Staff"] }, { name: "status", label: "Status", options: ["Active", "Inactive"] }];
    document.getElementById("addCustomer").onclick = () => modal("Add Customer", fields, {}, data => { const all = read("users"); all.push({ id: Date.now(), ...data }); write("users", all); customers(); });
    document.querySelectorAll(".edit-user").forEach(button => button.onclick = () => {
        const user = read("users").find(item => String(item.id) === button.dataset.id);
        modal("Edit Customer", fields, user, data => { write("users", read("users").map(item => String(item.id) === button.dataset.id ? { ...item, ...data } : item)); customers(); });
    });
    document.querySelectorAll(".delete-user").forEach(button => button.onclick = () => {
        if (!confirm("Delete this customer?")) return;
        write("users", read("users").filter(item => String(item.id) !== button.dataset.id)); customers();
    });
}

function products() {
    const items = read("products");
    content.innerHTML = page("Products", "Manage inventory, categories and pricing", `<button class="primary-btn" id="addProduct">+ Add Product</button>`) +
        `<div class="card management-card"><div class="table-tools"><input id="productSearch" class="management-search" placeholder="Search products..."><select id="categoryFilter"><option value="">All categories</option><option>Electronics</option><option>Accessories</option><option>Fashion</option><option>Grocery</option></select></div><div class="table-wrapper"><table><thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Status</th><th>Actions</th></tr></thead><tbody id="productRows">${items.map(item => `<tr data-search="${escapeHtml(`${item.name} ${item.category}`.toLowerCase())}" data-category="${escapeHtml(item.category)}"><td><strong>${escapeHtml(item.name)}</strong></td><td>${escapeHtml(item.category)}</td><td>$${Number(item.price).toLocaleString()}</td><td>${escapeHtml(item.stock)}</td><td><span class="status ${item.stock > 10 ? "completed" : item.stock > 0 ? "pending" : "cancelled"}">${escapeHtml(item.status)}</span></td><td><button class="table-action edit-product" data-id="${item.id}">Edit</button><button class="table-action delete delete-product" data-id="${item.id}">Delete</button></td></tr>`).join("")}</tbody></table></div></div>`;
    const filter = () => document.querySelectorAll("#productRows tr").forEach(row => {
        const query = document.getElementById("productSearch").value.toLowerCase();
        row.style.display = row.dataset.search.includes(query) && (!document.getElementById("categoryFilter").value || row.dataset.category === document.getElementById("categoryFilter").value) ? "" : "none";
    });
    document.getElementById("productSearch").oninput = filter;
    document.getElementById("categoryFilter").onchange = filter;
    const fields = [{ name: "name", label: "Product name", required: true }, { name: "category", label: "Category", options: ["Electronics", "Accessories", "Fashion", "Grocery"] }, { name: "price", label: "Price", type: "number", required: true }, { name: "stock", label: "Stock", type: "number", required: true }];
    document.getElementById("addProduct").onclick = () => modal("Add Product", fields, {}, data => { const all = read("products"); const stock = Number(data.stock); all.push({ id: Date.now(), ...data, price: Number(data.price), stock, status: stock > 10 ? "In Stock" : stock > 0 ? "Low Stock" : "Out of Stock" }); write("products", all); products(); });
    document.querySelectorAll(".edit-product").forEach(button => button.onclick = () => {
        const item = read("products").find(product => String(product.id) === button.dataset.id);
        modal("Edit Product", fields, item, data => { const stock = Number(data.stock); write("products", read("products").map(product => String(product.id) === button.dataset.id ? { ...product, ...data, price: Number(data.price), stock, status: stock > 10 ? "In Stock" : stock > 0 ? "Low Stock" : "Out of Stock" } : product)); products(); });
    });
    document.querySelectorAll(".delete-product").forEach(button => button.onclick = () => { if (confirm("Delete this product?")) { write("products", read("products").filter(item => String(item.id) !== button.dataset.id)); products(); } });
}

function orders() {
    const items = read("orders");
    content.innerHTML = page("Orders", "Review, update and remove orders") + `<div class="card management-card"><div class="table-wrapper"><table><thead><tr><th>Order</th><th>Customer</th><th>Product</th><th>Amount</th><th>Status</th><th>Actions</th></tr></thead><tbody>${items.map(order => `<tr><td><strong>${escapeHtml(order.id)}</strong></td><td>${escapeHtml(order.customer)}</td><td>${escapeHtml(order.product)}</td><td>$${Number(order.amount).toLocaleString()}</td><td><select class="order-status" data-id="${escapeHtml(order.id)}"><option ${order.status === "Completed" ? "selected" : ""}>Completed</option><option ${order.status === "Pending" ? "selected" : ""}>Pending</option><option ${order.status === "Cancelled" ? "selected" : ""}>Cancelled</option></select></td><td><button class="table-action delete delete-order" data-id="${escapeHtml(order.id)}">Delete</button></td></tr>`).join("")}</tbody></table></div></div>`;
    document.querySelectorAll(".order-status").forEach(select => select.onchange = () => write("orders", read("orders").map(order => order.id === select.dataset.id ? { ...order, status: select.value } : order)));
    document.querySelectorAll(".delete-order").forEach(button => button.onclick = () => { if (confirm("Delete this order?")) { write("orders", read("orders").filter(order => order.id !== button.dataset.id)); orders(); } });
}

function summary(title, subtitle, cards) {
    content.innerHTML = page(title, subtitle) + `<div class="stats-grid management-stats">${cards.map(card => `<div class="stat-card"><div class="stat-top"><div class="stat-icon ${card.color}">${card.icon}</div></div><p>${escapeHtml(card.label)}</p><h2>${escapeHtml(card.value)}</h2></div>`).join("")}</div>`;
}

function settings() {
    content.innerHTML = page("Settings", "Profile and application preferences") + `<div class="settings-grid"><div class="card"><h3>Profile</h3><div class="settings-row"><span>Name</span><strong>Admin User</strong></div><div class="settings-row"><span>Email</span><strong>admin@example.com</strong></div></div><div class="card"><h3>Preferences</h3><div class="settings-row"><span>Dark mode</span><button class="primary-btn" id="settingsTheme">${document.body.classList.contains("dark") ? "Disable" : "Enable"}</button></div><div class="settings-row"><span>Notifications</span><label class="switch"><input type="checkbox" checked><span></span></label></div></div></div>`;
    document.getElementById("settingsTheme").onclick = () => document.getElementById("themeToggle").click();
}

function showView(view) {
    if (!dashboardMarkup) dashboardMarkup = content.innerHTML;
    if (view === "dashboard") { content.innerHTML = dashboardMarkup; return; }
    if (view === "customers") customers();
    else if (view === "products") products();
    else if (view === "orders") orders();
    else if (view === "settings") settings();
    else if (view === "payments") summary("Payments", "Payment status and transactions", [{ icon: "✓", color: "green", label: "Paid", value: "$42,680" }, { icon: "◷", color: "orange", label: "Pending", value: "$8,420" }, { icon: "×", color: "blue", label: "Failed", value: "$1,120" }]);
    else if (view === "analytics") summary("Analytics", "Revenue, sales and customer insights", [{ icon: "↗", color: "blue", label: "Revenue", value: "$84,240" }, { icon: "🛒", color: "purple", label: "Sales", value: "12,840" }, { icon: "👥", color: "green", label: "Customers", value: "8,420" }, { icon: "📦", color: "orange", label: "Orders", value: "1,240" }]);
    else if (view === "messages") summary("Messages", "Recent customer conversations", [{ icon: "💬", color: "purple", label: "Unread", value: "5" }, { icon: "✓", color: "green", label: "Resolved", value: "28" }]);
    else summary("Help Center", "Support resources", [{ icon: "?", color: "blue", label: "Knowledge base", value: "24 articles" }, { icon: "✉", color: "purple", label: "Support", value: "Online" }]);
}

document.querySelectorAll(".menu-item[data-view]").forEach(item => item.addEventListener("click", event => {
    event.preventDefault();
    showView(item.dataset.view);
    document.querySelector(".header h1").textContent = item.dataset.view === "dashboard" ? "Dashboard" : item.querySelector("span:last-child").textContent;
}));