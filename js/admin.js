// ==========================================
// Admin Panel Initialization
// ==========================================
let allOrders = [];
let allCustomers = [];
let allReviews = [];
let allComplaints = [];
let currentOrderFilter = 'all';

document.addEventListener('DOMContentLoaded', () => {
    initializeAdminPanel();
});

async function initializeAdminPanel() {
    // Check admin authentication
    const isAdmin = localStorage.getItem('adminAuthenticated');
    if (isAdmin !== 'true') {
        alert('Unauthorized access! / وصول غير مصرح!\nRedirecting to home page...');
        window.location.href = 'index.html';
        return;
    }
    
    // Load all data
    await loadAllData();
    setupAdminEventListeners();
}

// ==========================================
// Event Listeners
// ==========================================
function setupAdminEventListeners() {
    // Logout button
    document.getElementById('adminLogoutBtn').addEventListener('click', () => {
        if (confirm('Logout from admin panel?\nتسجيل الخروج من لوحة الأدمن؟')) {
            localStorage.removeItem('adminAuthenticated');
            window.location.href = 'index.html';
        }
    });
    
    // Sidebar navigation
    document.querySelectorAll('.sidebar-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const section = link.getAttribute('data-section');
            showAdminSection(section);
            
            document.querySelectorAll('.sidebar-link').forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });
    
    // Edit order form
    document.getElementById('editOrderForm').addEventListener('submit', handleOrderUpdate);
    
    // Close modals
    document.querySelectorAll('.close').forEach(btn => {
        btn.addEventListener('click', () => {
            const modalId = btn.getAttribute('data-modal');
            closeModal(modalId);
        });
    });
}

function showAdminSection(sectionId) {
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(sectionId).classList.add('active');
}

// ==========================================
// Load All Data
// ==========================================
async function loadAllData() {
    await Promise.all([
        loadOrders(),
        loadCustomers(),
        loadReviews(),
        loadComplaints(),
        loadCounters()
    ]);
    
    updateAdminStats();
    displayRecentOrders();
}

async function loadOrders() {
    try {
        const response = await fetch('tables/orders?limit=10000');
        const data = await response.json();
        
        if (data.data) {
            allOrders = data.data.sort((a, b) => new Date(b.order_date) - new Date(a.order_date));
            displayAllOrders();
        }
    } catch (error) {
        console.error('Error loading orders:', error);
    }
}

async function loadCustomers() {
    try {
        const response = await fetch('tables/customers?limit=10000');
        const data = await response.json();
        
        if (data.data) {
            allCustomers = data.data;
            displayAllCustomers();
        }
    } catch (error) {
        console.error('Error loading customers:', error);
    }
}

async function loadReviews() {
    try {
        const response = await fetch('tables/reviews?limit=10000');
        const data = await response.json();
        
        if (data.data) {
            allReviews = data.data.sort((a, b) => new Date(b.review_date) - new Date(a.review_date));
            displayAllReviews();
        }
    } catch (error) {
        console.error('Error loading reviews:', error);
    }
}

async function loadComplaints() {
    try {
        const response = await fetch('tables/complaints?limit=10000');
        const data = await response.json();
        
        if (data.data) {
            allComplaints = data.data;
            displayAllComplaints();
        }
    } catch (error) {
        console.error('Error loading complaints:', error);
    }
}

async function loadCounters() {
    try {
        const response = await fetch('tables/counters?limit=100');
        const data = await response.json();
        
        if (data.data) {
            data.data.forEach(counter => {
                const element = document.getElementById(`counter${counter.id.charAt(0).toUpperCase() + counter.id.slice(1).replace(/_/g, '')}`);
                if (element) {
                    element.textContent = counter.counter_value.toLocaleString();
                }
            });
        }
    } catch (error) {
        console.error('Error loading counters:', error);
    }
}

// ==========================================
// Update Admin Stats
// ==========================================
function updateAdminStats() {
    const totalCustomers = allCustomers.length;
    const totalOrders = allOrders.length;
    const completedOrders = allOrders.filter(o => o.status === 'completed').length;
    const pendingOrders = allOrders.filter(o => o.status === 'pending').length;
    const totalReviews = allReviews.length;
    const pendingComplaints = allComplaints.filter(c => c.status === 'pending').length;
    
    document.getElementById('adminTotalCustomers').textContent = totalCustomers;
    document.getElementById('adminTotalOrders').textContent = totalOrders;
    document.getElementById('adminCompletedOrders').textContent = completedOrders;
    document.getElementById('adminPendingOrders').textContent = pendingOrders;
    document.getElementById('adminTotalReviews').textContent = totalReviews;
    document.getElementById('adminPendingComplaints').textContent = pendingComplaints;
}

// ==========================================
// Display Orders
// ==========================================
function displayRecentOrders() {
    const recentOrders = allOrders.slice(0, 10);
    const container = document.getElementById('adminRecentOrders');
    
    if (recentOrders.length === 0) {
        container.innerHTML = '<p class="no-data">No orders yet / لا توجد طلبات بعد</p>';
        return;
    }
    
    container.innerHTML = recentOrders.map(order => createAdminOrderCard(order)).join('');
}

function displayAllOrders() {
    const container = document.getElementById('adminOrdersList');
    
    if (allOrders.length === 0) {
        container.innerHTML = '<p class="no-data">No orders yet / لا توجد طلبات بعد</p>';
        return;
    }
    
    const filteredOrders = currentOrderFilter === 'all' 
        ? allOrders 
        : allOrders.filter(o => o.status === currentOrderFilter);
    
    if (filteredOrders.length === 0) {
        container.innerHTML = '<p class="no-data">No orders found / لا توجد طلبات</p>';
        return;
    }
    
    container.innerHTML = filteredOrders.map(order => createAdminOrderCard(order)).join('');
}

function createAdminOrderCard(order) {
    const date = new Date(order.order_date).toLocaleString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
    
    const statusMap = {
        'pending': { en: 'Pending', ar: 'معلق', class: 'pending' },
        'in_progress': { en: 'In Progress', ar: 'قيد التنفيذ', class: 'in_progress' },
        'completed': { en: 'Completed', ar: 'مكتمل', class: 'completed' },
        'cancelled': { en: 'Cancelled', ar: 'ملغي', class: 'cancelled' }
    };
    
    const status = statusMap[order.status] || statusMap.pending;
    const locationUrl = `https://www.google.com/maps?q=${order.location_lat},${order.location_lng}`;
    
    return `
        <div class="admin-order-card">
            <div class="order-header-full">
                <div class="order-info">
                    <div class="order-customer">
                        <i class="fas fa-user"></i>
                        ${order.customer_name}
                    </div>
                    <div class="order-phone">
                        <i class="fas fa-phone"></i>
                        ${order.customer_phone}
                    </div>
                    <div class="order-id">
                        <small>Order #${order.id.substring(0, 8)}</small>
                    </div>
                </div>
                <div>
                    <div class="order-status ${status.class}">
                        ${status.en} / ${status.ar}
                    </div>
                    <span class="order-type-badge ${order.order_type}">
                        ${order.order_type === 'special' ? 'Special Hours' : 'Regular'}
                    </span>
                </div>
            </div>
            
            <div class="order-body">
                <div class="order-details">${order.order_details}</div>
                <div class="order-weight-info">
                    <i class="fas fa-weight"></i> ${order.order_weight}
                </div>
                <div class="order-meta">
                    <span>
                        <i class="fas fa-clock"></i>
                        ${date}
                    </span>
                </div>
            </div>
            
            <div class="order-actions">
                <button class="btn-sm btn-edit" onclick="editOrder('${order.id}')">
                    <i class="fas fa-edit"></i>
                    Edit
                </button>
                ${order.status !== 'completed' ? `
                <button class="btn-sm btn-complete" onclick="markOrderComplete('${order.id}')">
                    <i class="fas fa-check"></i>
                    Complete
                </button>` : ''}
                <a href="${locationUrl}" target="_blank" class="btn-sm order-location-btn">
                    <i class="fas fa-map-marker-alt"></i>
                    Location
                </a>
                <button class="btn-sm btn-whatsapp" onclick="sendOrderToWhatsApp('${order.id}')">
                    <i class="fab fa-whatsapp"></i>
                    WhatsApp
                </button>
                <button class="btn-sm btn-print" onclick="printSingleOrder('${order.id}')">
                    <i class="fas fa-print"></i>
                    Print
                </button>
                <button class="btn-sm btn-delete" onclick="deleteOrder('${order.id}')">
                    <i class="fas fa-trash"></i>
                    Delete
                </button>
            </div>
        </div>
    `;
}

function filterAdminOrders(filter) {
    currentOrderFilter = filter;
    displayAllOrders();
    
    // Update filter buttons
    document.querySelectorAll('.orders-filter .filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-filter="${filter}"]`).classList.add('active');
}

window.filterAdminOrders = filterAdminOrders;

// ==========================================
// Order Management Functions
// ==========================================
function editOrder(orderId) {
    const order = allOrders.find(o => o.id === orderId);
    if (!order) return;
    
    document.getElementById('editOrderId').value = order.id;
    document.getElementById('editOrderStatus').value = order.status;
    document.getElementById('editOrderDetails').value = order.order_details;
    
    showModal('editOrderModal');
}

window.editOrder = editOrder;

async function handleOrderUpdate(e) {
    e.preventDefault();
    
    const orderId = document.getElementById('editOrderId').value;
    const status = document.getElementById('editOrderStatus').value;
    const details = document.getElementById('editOrderDetails').value;
    
    try {
        const response = await fetch(`tables/orders/${orderId}`, {
            method: 'PATCH',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({
                status: status,
                order_details: details,
                delivery_date: status === 'completed' ? new Date().toISOString() : null
            })
        });
        
        if (response.ok) {
            showNotification('Order updated successfully! / تم تحديث الطلب بنجاح!', 'success');
            closeModal('editOrderModal');
            await loadOrders();
            updateAdminStats();
        }
    } catch (error) {
        console.error('Error updating order:', error);
        showNotification('Failed to update order / فشل تحديث الطلب', 'error');
    }
}

async function markOrderComplete(orderId) {
    if (!confirm('Mark this order as completed? / وضع علامة مكتمل على هذا الطلب؟')) return;
    
    try {
        const response = await fetch(`tables/orders/${orderId}`, {
            method: 'PATCH',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({
                status: 'completed',
                delivery_date: new Date().toISOString()
            })
        });
        
        if (response.ok) {
            // Increment completed orders counter
            await incrementCounter('completed_orders');
            
            showNotification('Order marked as completed! / تم وضع علامة مكتمل!', 'success');
            await loadOrders();
            await loadCounters();
            updateAdminStats();
        }
    } catch (error) {
        console.error('Error completing order:', error);
        showNotification('Failed to complete order / فشل إكمال الطلب', 'error');
    }
}

window.markOrderComplete = markOrderComplete;

async function deleteOrder(orderId) {
    if (!confirm('Delete this order? This action cannot be undone. / حذف هذا الطلب؟ لا يمكن التراجع عن هذا الإجراء.')) return;
    
    try {
        const response = await fetch(`tables/orders/${orderId}`, {
            method: 'DELETE'
        });
        
        if (response.ok) {
            showNotification('Order deleted! / تم حذف الطلب!', 'success');
            await loadOrders();
            updateAdminStats();
        }
    } catch (error) {
        console.error('Error deleting order:', error);
        showNotification('Failed to delete order / فشل حذف الطلب', 'error');
    }
}

window.deleteOrder = deleteOrder;

// ==========================================
// WhatsApp Integration
// ==========================================
function sendOrderToWhatsApp(orderId) {
    const order = allOrders.find(o => o.id === orderId);
    if (!order) return;
    
    const message = `🛒 *Order from Etlob Ya Fandem*\n\n` +
                   `*Customer:* ${order.customer_name}\n` +
                   `*Phone:* ${order.customer_phone}\n` +
                   `*Order Details:* ${order.order_details}\n` +
                   `*Weight:* ${order.order_weight}\n` +
                   `*Type:* ${order.order_type}\n` +
                   `*Status:* ${order.status}\n` +
                   `*Location:* https://www.google.com/maps?q=${order.location_lat},${order.location_lng}\n` +
                   `*Order ID:* ${order.id.substring(0, 8)}\n` +
                   `*Date:* ${new Date(order.order_date).toLocaleString()}`;
    
    const whatsappUrl = `https://wa.me/${ENGINEER_YOUSSEF_WHATSAPP.replace('+', '')}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
}

window.sendOrderToWhatsApp = sendOrderToWhatsApp;

// ==========================================
// Print Functions
// ==========================================
function printSingleOrder(orderId) {
    const order = allOrders.find(o => o.id === orderId);
    if (!order) return;
    
    const printContent = `
        <div class="print-order">
            <h3>Order #${order.id.substring(0, 8)}</h3>
            <p><strong>Customer:</strong> ${order.customer_name}</p>
            <p><strong>Phone:</strong> ${order.customer_phone}</p>
            <p><strong>Details:</strong> ${order.order_details}</p>
            <p><strong>Weight:</strong> ${order.order_weight}</p>
            <p><strong>Type:</strong> ${order.order_type}</p>
            <p><strong>Status:</strong> ${order.status}</p>
            <p><strong>Location:</strong> ${order.location_lat}, ${order.location_lng}</p>
            <p><strong>Date:</strong> ${new Date(order.order_date).toLocaleString()}</p>
        </div>
    `;
    
    printOrders([order]);
}

window.printSingleOrder = printSingleOrder;

function printAllOrders() {
    if (allOrders.length === 0) {
        alert('No orders to print / لا توجد طلبات للطباعة');
        return;
    }
    
    printOrders(allOrders);
}

window.printAllOrders = printAllOrders;

function printOrders(orders) {
    const printWindow = window.open('', '_blank');
    
    const content = orders.map(order => `
        <div class="print-order">
            <h3>Order #${order.id.substring(0, 8)}</h3>
            <p><strong>Customer:</strong> ${order.customer_name}</p>
            <p><strong>Phone:</strong> ${order.customer_phone}</p>
            <p><strong>Details:</strong> ${order.order_details}</p>
            <p><strong>Weight:</strong> ${order.order_weight}</p>
            <p><strong>Type:</strong> ${order.order_type}</p>
            <p><strong>Status:</strong> ${order.status}</p>
            <p><strong>Location:</strong> https://www.google.com/maps?q=${order.location_lat},${order.location_lng}</p>
            <p><strong>Date:</strong> ${new Date(order.order_date).toLocaleString()}</p>
        </div>
    `).join('');
    
    printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Etlob Ya Fandem - Orders Report</title>
            <style>
                body { font-family: Arial, sans-serif; padding: 20px; }
                .print-header { text-align: center; margin-bottom: 30px; border-bottom: 2px solid #333; padding-bottom: 10px; }
                .print-order { border: 1px solid #ddd; padding: 15px; margin-bottom: 20px; page-break-inside: avoid; }
                .print-order h3 { margin: 0 0 10px 0; color: #FF6B35; }
                .print-order p { margin: 5px 0; }
                @media print {
                    .no-print { display: none; }
                }
            </style>
        </head>
        <body>
            <div class="print-header">
                <h1>Etlob Ya Fandem - Orders Report</h1>
                <p>اطلب يا فندم - تقرير الطلبات</p>
                <p>Generated on: ${new Date().toLocaleString()}</p>
                <p>Total Orders: ${orders.length}</p>
            </div>
            ${content}
            <div class="no-print" style="text-align: center; margin-top: 30px;">
                <button onclick="window.print()" style="padding: 10px 30px; font-size: 16px; cursor: pointer;">Print</button>
            </div>
        </body>
        </html>
    `);
    
    printWindow.document.close();
}

// ==========================================
// Excel Export Functions
// ==========================================
function exportAllToExcel() {
    const wb = XLSX.utils.book_new();
    
    // Orders Sheet
    if (allOrders.length > 0) {
        const ordersData = allOrders.map(order => ({
            'Order ID': order.id.substring(0, 8),
            'Customer Name': order.customer_name,
            'Customer Phone': order.customer_phone,
            'Order Details': order.order_details,
            'Weight': order.order_weight,
            'Status': order.status,
            'Type': order.order_type,
            'Location': `${order.location_lat}, ${order.location_lng}`,
            'Order Date': new Date(order.order_date).toLocaleString(),
            'Delivery Date': order.delivery_date ? new Date(order.delivery_date).toLocaleString() : 'N/A'
        }));
        const ordersSheet = XLSX.utils.json_to_sheet(ordersData);
        XLSX.utils.book_append_sheet(wb, ordersSheet, 'Orders');
    }
    
    // Customers Sheet
    if (allCustomers.length > 0) {
        const customersData = allCustomers.map(customer => ({
            'Customer ID': customer.id.substring(0, 8),
            'Name': customer.full_name,
            'Email': customer.email,
            'Phone': customer.phone,
            'Subscription Status': customer.subscription_status,
            'Subscription Start': customer.subscription_start ? new Date(customer.subscription_start).toLocaleDateString() : 'N/A',
            'Subscription End': customer.subscription_end ? new Date(customer.subscription_end).toLocaleDateString() : 'N/A',
            'Daily Orders Used': customer.daily_orders_used
        }));
        const customersSheet = XLSX.utils.json_to_sheet(customersData);
        XLSX.utils.book_append_sheet(wb, customersSheet, 'Customers');
    }
    
    // Reviews Sheet
    if (allReviews.length > 0) {
        const reviewsData = allReviews.map(review => ({
            'Review ID': review.id.substring(0, 8),
            'Customer Name': review.customer_name,
            'Rating': review.rating,
            'Comment': review.comment,
            'Date': new Date(review.review_date).toLocaleString()
        }));
        const reviewsSheet = XLSX.utils.json_to_sheet(reviewsData);
        XLSX.utils.book_append_sheet(wb, reviewsSheet, 'Reviews');
    }
    
    // Generate filename with timestamp
    const filename = `Etlob_Ya_Fandem_Data_${new Date().toISOString().split('T')[0]}.xlsx`;
    XLSX.writeFile(wb, filename);
    
    showNotification('Data exported successfully! / تم تصدير البيانات بنجاح!', 'success');
}

window.exportAllToExcel = exportAllToExcel;

function exportOrdersToExcel() {
    if (allOrders.length === 0) {
        alert('No orders to export / لا توجد طلبات للتصدير');
        return;
    }
    
    const ordersData = allOrders.map(order => ({
        'Order ID': order.id.substring(0, 8),
        'Customer Name': order.customer_name,
        'Customer Phone': order.customer_phone,
        'Order Details': order.order_details,
        'Weight': order.order_weight,
        'Status': order.status,
        'Type': order.order_type,
        'Location': `${order.location_lat}, ${order.location_lng}`,
        'Order Date': new Date(order.order_date).toLocaleString(),
        'Delivery Date': order.delivery_date ? new Date(order.delivery_date).toLocaleString() : 'N/A'
    }));
    
    const ws = XLSX.utils.json_to_sheet(ordersData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Orders');
    
    const filename = `Orders_${new Date().toISOString().split('T')[0]}.xlsx`;
    XLSX.writeFile(wb, filename);
    
    showNotification('Orders exported successfully! / تم تصدير الطلبات بنجاح!', 'success');
}

window.exportOrdersToExcel = exportOrdersToExcel;

function exportCustomersToExcel() {
    if (allCustomers.length === 0) {
        alert('No customers to export / لا يوجد عملاء للتصدير');
        return;
    }
    
    const customersData = allCustomers.map(customer => ({
        'Customer ID': customer.id.substring(0, 8),
        'Name': customer.full_name,
        'Email': customer.email,
        'Phone': customer.phone,
        'Subscription Status': customer.subscription_status,
        'Subscription Start': customer.subscription_start ? new Date(customer.subscription_start).toLocaleDateString() : 'N/A',
        'Subscription End': customer.subscription_end ? new Date(customer.subscription_end).toLocaleDateString() : 'N/A',
        'Daily Orders Used': customer.daily_orders_used
    }));
    
    const ws = XLSX.utils.json_to_sheet(customersData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Customers');
    
    const filename = `Customers_${new Date().toISOString().split('T')[0]}.xlsx`;
    XLSX.writeFile(wb, filename);
    
    showNotification('Customers exported successfully! / تم تصدير العملاء بنجاح!', 'success');
}

window.exportCustomersToExcel = exportCustomersToExcel;

function exportReviewsToExcel() {
    if (allReviews.length === 0) {
        alert('No reviews to export / لا توجد تقييمات للتصدير');
        return;
    }
    
    const reviewsData = allReviews.map(review => ({
        'Review ID': review.id.substring(0, 8),
        'Customer Name': review.customer_name,
        'Rating': review.rating,
        'Comment': review.comment,
        'Date': new Date(review.review_date).toLocaleString()
    }));
    
    const ws = XLSX.utils.json_to_sheet(reviewsData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Reviews');
    
    const filename = `Reviews_${new Date().toISOString().split('T')[0]}.xlsx`;
    XLSX.writeFile(wb, filename);
    
    showNotification('Reviews exported successfully! / تم تصدير التقييمات بنجاح!', 'success');
}

window.exportReviewsToExcel = exportReviewsToExcel;

// ==========================================
// Display Customers
// ==========================================
function displayAllCustomers() {
    const container = document.getElementById('adminCustomersList');
    
    if (allCustomers.length === 0) {
        container.innerHTML = '<p class="no-data">No customers yet / لا يوجد عملاء بعد</p>';
        return;
    }
    
    container.innerHTML = allCustomers.map(customer => {
        const subStatus = customer.subscription_status === 'active' ? 'active' : 'inactive';
        const subLabel = customer.subscription_status === 'active' ? 'Active / نشط' : 'Inactive / غير نشط';
        
        return `
            <div class="customer-card">
                <div class="customer-header">
                    <div class="customer-info">
                        <h3>${customer.full_name}</h3>
                        <div class="customer-email">
                            <i class="fas fa-envelope"></i>
                            ${customer.email}
                        </div>
                    </div>
                    <div class="subscription-badge ${subStatus}">
                        ${subLabel}
                    </div>
                </div>
                <div class="customer-meta">
                    <span>
                        <i class="fas fa-phone"></i>
                        ${customer.phone}
                    </span>
                    <span>
                        <i class="fas fa-calendar"></i>
                        Orders Today: ${customer.daily_orders_used}/3
                    </span>
                </div>
                <div class="customer-actions">
                    <button class="btn-sm btn-delete" onclick="deleteCustomer('${customer.id}')">
                        <i class="fas fa-trash"></i>
                        Delete
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

async function deleteCustomer(customerId) {
    if (!confirm('Delete this customer? This action cannot be undone. / حذف هذا العميل؟ لا يمكن التراجع عن هذا الإجراء.')) return;
    
    try {
        const response = await fetch(`tables/customers/${customerId}`, {
            method: 'DELETE'
        });
        
        if (response.ok) {
            showNotification('Customer deleted! / تم حذف العميل!', 'success');
            await loadCustomers();
            updateAdminStats();
        }
    } catch (error) {
        console.error('Error deleting customer:', error);
        showNotification('Failed to delete customer / فشل حذف العميل', 'error');
    }
}

window.deleteCustomer = deleteCustomer;

// ==========================================
// Display Reviews
// ==========================================
function displayAllReviews() {
    const container = document.getElementById('adminReviewsList');
    
    if (allReviews.length === 0) {
        container.innerHTML = '<p class="no-data">No reviews yet / لا توجد تقييمات بعد</p>';
        return;
    }
    
    container.innerHTML = allReviews.map(review => {
        const stars = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);
        const date = new Date(review.review_date).toLocaleDateString();
        
        return `
            <div class="admin-review-card">
                <div class="review-header-admin">
                    <div class="review-customer-info">
                        <h4>${review.customer_name}</h4>
                        <div class="review-rating-large">${stars}</div>
                        <div class="review-date-admin">${date}</div>
                    </div>
                </div>
                <div class="review-comment">${review.comment}</div>
                <div class="order-actions">
                    <button class="btn-sm btn-delete" onclick="deleteReview('${review.id}')">
                        <i class="fas fa-trash"></i>
                        Delete
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

async function deleteReview(reviewId) {
    if (!confirm('Delete this review? / حذف هذا التقييم؟')) return;
    
    try {
        const response = await fetch(`tables/reviews/${reviewId}`, {
            method: 'DELETE'
        });
        
        if (response.ok) {
            showNotification('Review deleted! / تم حذف التقييم!', 'success');
            await loadReviews();
            updateAdminStats();
        }
    } catch (error) {
        console.error('Error deleting review:', error);
        showNotification('Failed to delete review / فشل حذف التقييم', 'error');
    }
}

window.deleteReview = deleteReview;

// ==========================================
// Display Complaints
// ==========================================
function displayAllComplaints() {
    const container = document.getElementById('adminComplaintsList');
    
    if (allComplaints.length === 0) {
        container.innerHTML = '<p class="no-data">No complaints yet / لا توجد شكاوى بعد</p>';
        return;
    }
    
    container.innerHTML = allComplaints.map(complaint => {
        const date = new Date(complaint.complaint_date).toLocaleDateString();
        const statusLabel = complaint.status === 'resolved' ? 'Resolved / محلول' : 'Pending / معلق';
        
        return `
            <div class="complaint-card">
                <div class="complaint-header">
                    <h4>${complaint.customer_name}</h4>
                    <div class="complaint-status ${complaint.status}">
                        ${statusLabel}
                    </div>
                </div>
                <p>${complaint.complaint_text}</p>
                <div class="review-date-admin">${date}</div>
                <div class="order-actions">
                    ${complaint.status !== 'resolved' ? `
                    <button class="btn-sm btn-complete" onclick="resolveComplaint('${complaint.id}')">
                        <i class="fas fa-check"></i>
                        Resolve
                    </button>` : ''}
                    <button class="btn-sm btn-delete" onclick="deleteComplaint('${complaint.id}')">
                        <i class="fas fa-trash"></i>
                        Delete
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

async function resolveComplaint(complaintId) {
    try {
        const response = await fetch(`tables/complaints/${complaintId}`, {
            method: 'PATCH',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({ status: 'resolved' })
        });
        
        if (response.ok) {
            showNotification('Complaint resolved! / تم حل الشكوى!', 'success');
            await loadComplaints();
            updateAdminStats();
        }
    } catch (error) {
        console.error('Error resolving complaint:', error);
        showNotification('Failed to resolve complaint / فشل حل الشكوى', 'error');
    }
}

window.resolveComplaint = resolveComplaint;

async function deleteComplaint(complaintId) {
    if (!confirm('Delete this complaint? / حذف هذه الشكوى؟')) return;
    
    try {
        const response = await fetch(`tables/complaints/${complaintId}`, {
            method: 'DELETE'
        });
        
        if (response.ok) {
            showNotification('Complaint deleted! / تم حذف الشكوى!', 'success');
            await loadComplaints();
            updateAdminStats();
        }
    } catch (error) {
        console.error('Error deleting complaint:', error);
        showNotification('Failed to delete complaint / فشل حذف الشكوى', 'error');
    }
}

window.deleteComplaint = deleteComplaint;

// ==========================================
// Counter Management
// ==========================================
async function incrementCounterManual(counterId) {
    if (!confirm('Increment this counter? / زيادة هذا العداد؟')) return;
    
    await incrementCounter(counterId);
    await loadCounters();
    showNotification('Counter incremented! / تم زيادة العداد!', 'success');
}

window.incrementCounterManual = incrementCounterManual;