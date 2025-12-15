// ==========================================
// Dashboard Initialization
// ==========================================
let currentCustomer = null;
let customerOrders = [];
let selectedRating = 0;

document.addEventListener('DOMContentLoaded', () => {
    initializeDashboard();
});

async function initializeDashboard() {
    // Check authentication
    const savedUser = localStorage.getItem('currentUser');
    if (!savedUser) {
        alert('Please login first\nالرجاء تسجيل الدخول أولاً');
        window.location.href = 'index.html';
        return;
    }
    
    currentCustomer = JSON.parse(savedUser);
    
    // Load user data
    loadUserProfile();
    await loadUserOrders();
    await loadUserReviews();
    updateSubscriptionStatus();
    setupDashboardEventListeners();
    requestGeolocation();
}

// ==========================================
// Event Listeners Setup
// ==========================================
function setupDashboardEventListeners() {
    // Logout button
    document.getElementById('logoutBtn').addEventListener('click', () => {
        if (confirm('Are you sure you want to logout?\nهل أنت متأكد من تسجيل الخروج؟')) {
            localStorage.removeItem('currentUser');
            window.location.href = 'index.html';
        }
    });
    
    // Sidebar navigation
    document.querySelectorAll('.sidebar-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const section = link.getAttribute('data-section');
            showSection(section);
            
            // Update active state
            document.querySelectorAll('.sidebar-link').forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });
    
    // New order form
    document.getElementById('newOrderForm').addEventListener('submit', handleNewOrder);
    
    // Update location button
    document.getElementById('updateLocationBtn').addEventListener('click', updateLocation);
    
    // Orders filter
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.getAttribute('data-filter');
            filterOrders(filter);
        });
    });
    
    // Rating input
    document.querySelectorAll('#ratingInput i').forEach(star => {
        star.addEventListener('click', () => {
            selectedRating = parseInt(star.getAttribute('data-rating'));
            document.getElementById('ratingValue').value = selectedRating;
            updateRatingStars();
        });
    });
    
    // Review form
    document.getElementById('reviewForm').addEventListener('submit', handleNewReview);
    
    // Profile form
    document.getElementById('profileForm').addEventListener('submit', handleProfileUpdate);
    
    // Subscription button
    document.getElementById('activateSubscriptionBtn').addEventListener('click', handleSubscriptionActivation);
}

// ==========================================
// Section Navigation
// ==========================================
function showSection(sectionId) {
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(sectionId).classList.add('active');
}

window.showSection = showSection;

// ==========================================
// User Profile
// ==========================================
function loadUserProfile() {
    document.getElementById('userName').textContent = currentCustomer.full_name;
    document.getElementById('userEmail').textContent = currentCustomer.email;
    
    // Load profile form
    document.getElementById('profileName').value = currentCustomer.full_name;
    document.getElementById('profileEmail').value = currentCustomer.email;
    document.getElementById('profilePhone').value = currentCustomer.phone;
}

async function handleProfileUpdate(e) {
    e.preventDefault();
    
    const name = document.getElementById('profileName').value.trim();
    const email = document.getElementById('profileEmail').value.trim();
    const phone = document.getElementById('profilePhone').value.trim();
    const password = document.getElementById('profilePassword').value;
    
    const updateData = {
        full_name: name,
        email: email,
        phone: phone
    };
    
    if (password) {
        updateData.password = password;
    }
    
    try {
        const response = await fetch(`tables/customers/${currentCustomer.id}`, {
            method: 'PATCH',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(updateData)
        });
        
        if (response.ok) {
            const updatedCustomer = await response.json();
            currentCustomer = updatedCustomer;
            localStorage.setItem('currentUser', JSON.stringify(updatedCustomer));
            
            loadUserProfile();
            showNotification('Profile updated successfully!\nتم تحديث الملف الشخصي بنجاح!', 'success');
            document.getElementById('profilePassword').value = '';
        }
    } catch (error) {
        console.error('Profile update error:', error);
        showNotification('Failed to update profile\nفشل تحديث الملف الشخصي', 'error');
    }
}

// ==========================================
// Orders Management
// ==========================================
async function loadUserOrders() {
    try {
        const response = await fetch(`tables/orders?limit=1000`);
        const data = await response.json();
        
        if (data.data) {
            // Filter orders for current customer
            customerOrders = data.data.filter(order => order.customer_id === currentCustomer.id);
            
            // Sort by date (newest first)
            customerOrders.sort((a, b) => new Date(b.order_date) - new Date(a.order_date));
            
            updateOrdersStats();
            displayRecentOrders();
            displayAllOrders();
        }
    } catch (error) {
        console.error('Error loading orders:', error);
    }
}

function updateOrdersStats() {
    const total = customerOrders.length;
    const completed = customerOrders.filter(o => o.status === 'completed').length;
    const inProgress = customerOrders.filter(o => o.status === 'in_progress').length;
    const pending = customerOrders.filter(o => o.status === 'pending').length;
    
    document.getElementById('totalOrdersCount').textContent = total;
    document.getElementById('completedOrdersCount').textContent = completed;
    document.getElementById('inProgressOrdersCount').textContent = inProgress;
    document.getElementById('pendingOrdersCount').textContent = pending;
}

function displayRecentOrders() {
    const recentOrders = customerOrders.slice(0, 5);
    const container = document.getElementById('recentOrdersList');
    
    if (recentOrders.length === 0) {
        container.innerHTML = `
            <p class="no-data">
                <span class="en">No orders yet. Place your first order now!</span>
                <span class="ar">لا توجد طلبات بعد. اطلب طلبك الأول الآن!</span>
            </p>
        `;
        return;
    }
    
    container.innerHTML = recentOrders.map(order => createOrderCard(order)).join('');
}

function displayAllOrders() {
    const container = document.getElementById('ordersList');
    
    if (customerOrders.length === 0) {
        container.innerHTML = `
            <p class="no-data">
                <span class="en">No orders yet. Place your first order now!</span>
                <span class="ar">لا توجد طلبات بعد. اطلب طلبك الأول الآن!</span>
            </p>
        `;
        return;
    }
    
    container.innerHTML = customerOrders.map(order => createOrderCard(order)).join('');
}

function filterOrders(filter) {
    const container = document.getElementById('ordersList');
    let filteredOrders = customerOrders;
    
    if (filter !== 'all') {
        filteredOrders = customerOrders.filter(order => order.status === filter);
    }
    
    if (filteredOrders.length === 0) {
        container.innerHTML = `
            <p class="no-data">
                <span class="en">No orders found</span>
                <span class="ar">لا توجد طلبات</span>
            </p>
        `;
        return;
    }
    
    container.innerHTML = filteredOrders.map(order => createOrderCard(order)).join('');
}

function createOrderCard(order) {
    const date = new Date(order.order_date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
    
    const statusMap = {
        'pending': { en: 'Pending', ar: 'معلق' },
        'in_progress': { en: 'In Progress', ar: 'قيد التنفيذ' },
        'completed': { en: 'Completed', ar: 'مكتمل' },
        'cancelled': { en: 'Cancelled', ar: 'ملغي' }
    };
    
    const status = statusMap[order.status] || statusMap.pending;
    
    return `
        <div class="order-card">
            <div class="order-header">
                <div class="order-id">
                    <span class="en">Order #${order.id.substring(0, 8)}</span>
                </div>
                <div class="order-status ${order.status}">
                    <span class="en">${status.en}</span> / <span class="ar">${status.ar}</span>
                </div>
            </div>
            <div class="order-body">
                <div class="order-details">${order.order_details}</div>
                <div class="order-meta">
                    <span>
                        <i class="fas fa-weight"></i>
                        ${order.order_weight}
                    </span>
                    <span>
                        <i class="fas fa-clock"></i>
                        ${date}
                    </span>
                    <span>
                        <i class="fas fa-tag"></i>
                        <span class="en">${order.order_type === 'special' ? 'Special Hours' : 'Regular Hours'}</span>
                    </span>
                </div>
            </div>
        </div>
    `;
}

async function handleNewOrder(e) {
    e.preventDefault();
    
    const details = document.getElementById('orderDetails').value.trim();
    const weight = document.getElementById('orderWeight').value;
    
    if (!details || !weight) {
        showNotification('Please fill in all fields\nالرجاء ملء جميع الحقول', 'error');
        return;
    }
    
    // Check subscription and daily limits
    if (currentCustomer.subscription_status === 'active') {
        const today = new Date().toISOString().split('T')[0];
        if (currentCustomer.last_order_date !== today) {
            // Reset daily counter
            currentCustomer.daily_orders_used = 0;
            currentCustomer.last_order_date = today;
        }
        
        if (currentCustomer.daily_orders_used >= 3) {
            showNotification('Daily order limit reached (3 orders)\nتم الوصول للحد اليومي (3 طلبات)', 'error');
            return;
        }
    }
    
    // Get location
    let location = userLocation;
    if (!location) {
        try {
            location = await getCurrentLocation();
        } catch (error) {
            showNotification('Location required. Please enable location access.\nالموقع مطلوب. يرجى تفعيل الوصول للموقع.', 'error');
            return;
        }
    }
    
    // Determine order type based on time
    const hour = new Date().getHours();
    const orderType = (hour >= 0 && hour < 9) ? 'special' : 'regular';
    
    const newOrder = {
        customer_id: currentCustomer.id,
        customer_name: currentCustomer.full_name,
        customer_phone: currentCustomer.phone,
        order_details: details,
        order_weight: weight,
        location_lat: location.lat.toString(),
        location_lng: location.lng.toString(),
        location_address: `${location.lat.toFixed(6)}, ${location.lng.toFixed(6)}`,
        status: 'pending',
        order_type: orderType,
        order_date: new Date().toISOString(),
        delivery_date: null
    };
    
    try {
        const response = await fetch('tables/orders', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(newOrder)
        });
        
        if (response.ok) {
            const order = await response.json();
            
            // Increment counters
            await incrementCounter('total_orders');
            
            // Update customer daily orders
            if (currentCustomer.subscription_status === 'active') {
                currentCustomer.daily_orders_used++;
                await fetch(`tables/customers/${currentCustomer.id}`, {
                    method: 'PATCH',
                    headers: {'Content-Type': 'application/json'},
                    body: JSON.stringify({
                        daily_orders_used: currentCustomer.daily_orders_used,
                        last_order_date: new Date().toISOString().split('T')[0]
                    })
                });
                localStorage.setItem('currentUser', JSON.stringify(currentCustomer));
            }
            
            // Send WhatsApp notification (opens WhatsApp)
            sendWhatsAppNotification(order);
            
            showNotification('Order placed successfully!\nتم إرسال الطلب بنجاح!', 'success');
            
            // Reset form
            document.getElementById('newOrderForm').reset();
            
            // Reload orders
            await loadUserOrders();
            
            // Switch to orders view
            showSection('my-orders');
            document.querySelectorAll('.sidebar-link').forEach(l => l.classList.remove('active'));
            document.querySelector('[data-section="my-orders"]').classList.add('active');
        }
    } catch (error) {
        console.error('Order submission error:', error);
        showNotification('Failed to place order\nفشل إرسال الطلب', 'error');
    }
}

function sendWhatsAppNotification(order) {
    const message = `🛒 New Order from Etlob Ya Fandem\n\n` +
                   `Customer: ${order.customer_name}\n` +
                   `Phone: ${order.customer_phone}\n` +
                   `Order: ${order.order_details}\n` +
                   `Weight: ${order.order_weight}\n` +
                   `Type: ${order.order_type}\n` +
                   `Location: https://www.google.com/maps?q=${order.location_lat},${order.location_lng}\n` +
                   `Order ID: ${order.id}`;
    
    const whatsappUrl = `https://wa.me/${ENGINEER_YOUSSEF_WHATSAPP.replace('+', '')}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
}

// ==========================================
// Location Management
// ==========================================
async function updateLocation() {
    try {
        const location = await getCurrentLocation();
        userLocation = location;
        document.getElementById('locationText').textContent = 
            `Location detected: ${location.lat.toFixed(6)}, ${location.lng.toFixed(6)}`;
        showNotification('Location updated!\nتم تحديث الموقع!', 'success');
    } catch (error) {
        showNotification('Failed to get location\nفشل الحصول على الموقع', 'error');
    }
}

function requestGeolocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                userLocation = {
                    lat: position.coords.latitude,
                    lng: position.coords.longitude
                };
                document.getElementById('locationText').textContent = 
                    `Location detected: ${userLocation.lat.toFixed(6)}, ${userLocation.lng.toFixed(6)}`;
            },
            (error) => {
                document.getElementById('locationText').textContent = 
                    'Location access denied. Click button to enable / تم رفض الوصول للموقع';
            }
        );
    }
}

// ==========================================
// Subscription Management
// ==========================================
function updateSubscriptionStatus() {
    const statusContainer = document.getElementById('subscriptionStatus');
    const actionContainer = document.getElementById('subscriptionAction');
    
    if (currentCustomer.subscription_status === 'active') {
        const endDate = new Date(currentCustomer.subscription_end);
        const today = new Date();
        const daysLeft = Math.ceil((endDate - today) / (1000 * 60 * 60 * 24));
        const ordersLeft = 3 - currentCustomer.daily_orders_used;
        
        statusContainer.innerHTML = `
            <div class="subscription-active">
                <i class="fas fa-check-circle"></i>
                <div class="subscription-info">
                    <h3>
                        <span class="en">Active Subscription</span>
                        <span class="ar">اشتراك نشط</span>
                    </h3>
                    <div class="subscription-details">
                        <div class="subscription-detail">
                            <strong>${daysLeft}</strong>
                            <span>
                                <span class="en">Days Left</span>
                                <span class="ar">يوم متبقي</span>
                            </span>
                        </div>
                        <div class="subscription-detail">
                            <strong>${ordersLeft}/3</strong>
                            <span>
                                <span class="en">Orders Today</span>
                                <span class="ar">طلبات اليوم</span>
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        actionContainer.innerHTML = `
            <button class="btn-secondary btn-large" onclick="alert('Subscription is active / الاشتراك نشط')">
                <i class="fas fa-check"></i>
                <span class="en">Active Subscription</span>
                <span class="ar">اشتراك نشط</span>
            </button>
        `;
    }
}

async function handleSubscriptionActivation() {
    if (confirm('Activate monthly subscription for 200 EGP?\nتفعيل الاشتراك الشهري ب 200 جنيه؟')) {
        const today = new Date();
        const endDate = new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000);
        
        try {
            const response = await fetch(`tables/customers/${currentCustomer.id}`, {
                method: 'PATCH',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({
                    subscription_status: 'active',
                    subscription_start: today.toISOString(),
                    subscription_end: endDate.toISOString(),
                    daily_orders_used: 0,
                    last_order_date: today.toISOString().split('T')[0]
                })
            });
            
            if (response.ok) {
                currentCustomer = await response.json();
                localStorage.setItem('currentUser', JSON.stringify(currentCustomer));
                
                updateSubscriptionStatus();
                showNotification('Subscription activated successfully!\nتم تفعيل الاشتراك بنجاح!', 'success');
                
                showSection('overview');
                document.querySelectorAll('.sidebar-link').forEach(l => l.classList.remove('active'));
                document.querySelector('[data-section="overview"]').classList.add('active');
            }
        } catch (error) {
            console.error('Subscription error:', error);
            showNotification('Failed to activate subscription\nفشل تفعيل الاشتراك', 'error');
        }
    }
}

// ==========================================
// Reviews Management
// ==========================================
async function loadUserReviews() {
    try {
        const response = await fetch(`tables/reviews?limit=1000`);
        const data = await response.json();
        
        if (data.data) {
            const customerReviews = data.data.filter(review => review.customer_id === currentCustomer.id);
            displayReviews(customerReviews);
        }
    } catch (error) {
        console.error('Error loading reviews:', error);
    }
}

function displayReviews(reviews) {
    const container = document.getElementById('reviewsList');
    
    if (reviews.length === 0) {
        container.innerHTML = `
            <p class="no-data">
                <span class="en">No reviews yet. Add your first review!</span>
                <span class="ar">لا توجد تقييمات بعد. أضف تقييمك الأول!</span>
            </p>
        `;
        return;
    }
    
    container.innerHTML = reviews.map(review => {
        const date = new Date(review.review_date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
        
        const stars = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);
        
        return `
            <div class="review-card">
                <div class="review-header">
                    <div class="review-rating">${stars}</div>
                    <div class="review-date">${date}</div>
                </div>
                <div class="review-comment">${review.comment}</div>
            </div>
        `;
    }).join('');
}

function updateRatingStars() {
    document.querySelectorAll('#ratingInput i').forEach((star, index) => {
        if (index < selectedRating) {
            star.classList.remove('far');
            star.classList.add('fas');
        } else {
            star.classList.remove('fas');
            star.classList.add('far');
        }
    });
}

async function handleNewReview(e) {
    e.preventDefault();
    
    const rating = parseInt(document.getElementById('ratingValue').value);
    const comment = document.getElementById('reviewComment').value.trim();
    
    if (rating === 0) {
        showNotification('Please select a rating\nالرجاء اختيار التقييم', 'error');
        return;
    }
    
    if (!comment) {
        showNotification('Please write your review\nالرجاء كتابة التقييم', 'error');
        return;
    }
    
    const newReview = {
        customer_id: currentCustomer.id,
        customer_name: currentCustomer.full_name,
        rating: rating,
        comment: comment,
        review_date: new Date().toISOString()
    };
    
    try {
        const response = await fetch('tables/reviews', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(newReview)
        });
        
        if (response.ok) {
            // Increment satisfied customers counter if rating >= 4
            if (rating >= 4) {
                await incrementCounter('satisfied_customers');
            }
            
            showNotification('Review submitted successfully!\nتم إرسال التقييم بنجاح!', 'success');
            
            // Reset form
            document.getElementById('reviewForm').reset();
            selectedRating = 0;
            updateRatingStars();
            
            // Reload reviews
            await loadUserReviews();
        }
    } catch (error) {
        console.error('Review submission error:', error);
        showNotification('Failed to submit review\nفشل إرسال التقييم', 'error');
    }
}