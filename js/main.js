// ==========================================
// Global Variables & Configuration
// ==========================================
const ADMIN_CODE = '202510040';
const ADMIN_PASSWORD = 'poiulkjhm';
const ENGINEER_YOUSSEF_WHATSAPP = '+201234567890';

let currentUser = null;
let userLocation = null;

// ==========================================
// Initialization
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
    loadCounters();
    checkUserSession();
    setupEventListeners();
    requestGeolocation();
});

function initializeApp() {
    console.log('🚀 Etlob Ya Fandem - Application Initialized');
}

// ==========================================
// User Session Management
// ==========================================
function checkUserSession() {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateUIForLoggedInUser();
    }
}

function updateUIForLoggedInUser() {
    const loginBtn = document.getElementById('loginBtn');
    const signupBtn = document.getElementById('signupBtn');
    
    if (loginBtn && signupBtn) {
        loginBtn.innerHTML = `
            <span class="en">Dashboard</span>
            <span class="ar">لوحة التحكم</span>
        `;
        loginBtn.onclick = () => window.location.href = 'dashboard.html';
        signupBtn.innerHTML = `
            <span class="en">Logout</span>
            <span class="ar">تسجيل الخروج</span>
        `;
        signupBtn.onclick = logout;
    }
}

function logout() {
    if (confirm('Are you sure you want to logout?\nهل أنت متأكد من تسجيل الخروج؟')) {
        localStorage.removeItem('currentUser');
        currentUser = null;
        window.location.reload();
    }
}

// ==========================================
// Event Listeners Setup
// ==========================================
function setupEventListeners() {
    // Mobile Menu Toggle
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
        });
    }
    
    // Close mobile menu when clicking links
    const mobileLinks = document.querySelectorAll('.mobile-link');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
        });
    });
    
    // Modal Controls
    setupModalControls();
    
    // Form Submissions
    setupFormHandlers();
    
    // Navigation Scroll Effect
    setupScrollEffect();
    
    // Hero Buttons
    setupHeroButtons();
    
    // Admin Access (Hidden - Triple click on logo)
    setupAdminAccess();
}

function setupScrollEffect() {
    window.addEventListener('scroll', () => {
        const navbar = document.getElementById('navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

function setupHeroButtons() {
    const orderNowBtn = document.getElementById('orderNowBtn');
    const subscribeNowBtn = document.getElementById('subscribeNowBtn');
    
    if (orderNowBtn) {
        orderNowBtn.addEventListener('click', () => {
            if (currentUser) {
                window.location.href = 'dashboard.html';
            } else {
                showModal('signupModal');
            }
        });
    }
    
    if (subscribeNowBtn) {
        subscribeNowBtn.addEventListener('click', () => {
            if (currentUser) {
                window.location.href = 'dashboard.html';
            } else {
                showModal('signupModal');
            }
        });
    }
}

function setupAdminAccess() {
    const logo = document.querySelector('.logo');
    let clickCount = 0;
    let clickTimer = null;
    
    if (logo) {
        logo.addEventListener('click', () => {
            clickCount++;
            
            if (clickCount === 1) {
                clickTimer = setTimeout(() => {
                    clickCount = 0;
                }, 1000);
            }
            
            if (clickCount === 3) {
                clearTimeout(clickTimer);
                clickCount = 0;
                showModal('adminLoginModal');
            }
        });
    }
}

// ==========================================
// Modal Management
// ==========================================
function setupModalControls() {
    // Login Button
    const loginBtn = document.getElementById('loginBtn');
    if (loginBtn && !currentUser) {
        loginBtn.addEventListener('click', () => showModal('loginModal'));
    }
    
    // Signup Button
    const signupBtn = document.getElementById('signupBtn');
    if (signupBtn && !currentUser) {
        signupBtn.addEventListener('click', () => showModal('signupModal'));
    }
    
    // Close Buttons
    const closeButtons = document.querySelectorAll('.close');
    closeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const modalId = btn.getAttribute('data-modal');
            closeModal(modalId);
        });
    });
    
    // Click outside to close
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            e.target.classList.remove('active');
        }
    });
    
    // Switch between login and signup
    const switchToSignup = document.getElementById('switchToSignup');
    const switchToLogin = document.getElementById('switchToLogin');
    
    if (switchToSignup) {
        switchToSignup.addEventListener('click', (e) => {
            e.preventDefault();
            closeModal('loginModal');
            showModal('signupModal');
        });
    }
    
    if (switchToLogin) {
        switchToLogin.addEventListener('click', (e) => {
            e.preventDefault();
            closeModal('signupModal');
            showModal('loginModal');
        });
    }
}

function showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
    }
}

// ==========================================
// Form Handlers
// ==========================================
function setupFormHandlers() {
    // Login Form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    // Signup Form
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }
    
    // Admin Login Form
    const adminLoginForm = document.getElementById('adminLoginForm');
    if (adminLoginForm) {
        adminLoginForm.addEventListener('submit', handleAdminLogin);
    }
}

async function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    
    if (!email || !password) {
        showNotification('Please fill in all fields\nالرجاء ملء جميع الحقول', 'error');
        return;
    }
    
    try {
        // Fetch customer from database
        const response = await fetch(`tables/customers?search=${email}&limit=1`);
        const data = await response.json();
        
        if (data.data && data.data.length > 0) {
            const customer = data.data[0];
            
            // Simple password check (in production, use proper hashing)
            if (customer.password === password) {
                currentUser = customer;
                localStorage.setItem('currentUser', JSON.stringify(customer));
                
                showNotification('Login successful! Redirecting...\nتم تسجيل الدخول بنجاح! جاري التحويل...', 'success');
                
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 1500);
            } else {
                showNotification('Invalid password\nكلمة المرور غير صحيحة', 'error');
            }
        } else {
            showNotification('Account not found\nالحساب غير موجود', 'error');
        }
    } catch (error) {
        console.error('Login error:', error);
        showNotification('Login failed. Please try again.\nفشل تسجيل الدخول. حاول مرة أخرى.', 'error');
    }
}

async function handleSignup(e) {
    e.preventDefault();
    
    const name = document.getElementById('signupName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const phone = document.getElementById('signupPhone').value.trim();
    const password = document.getElementById('signupPassword').value;
    
    if (!name || !email || !phone || !password) {
        showNotification('Please fill in all fields\nالرجاء ملء جميع الحقول', 'error');
        return;
    }
    
    // Validate email
    if (!isValidEmail(email)) {
        showNotification('Please enter a valid email\nالرجاء إدخال بريد إلكتروني صحيح', 'error');
        return;
    }
    
    try {
        // Check if email already exists
        const checkResponse = await fetch(`tables/customers?search=${email}&limit=1`);
        const checkData = await checkResponse.json();
        
        if (checkData.data && checkData.data.length > 0) {
            showNotification('Email already registered\nالبريد الإلكتروني مسجل بالفعل', 'error');
            return;
        }
        
        // Create new customer
        const newCustomer = {
            full_name: name,
            email: email,
            phone: phone,
            password: password, // In production, hash this
            subscription_status: 'inactive',
            subscription_start: null,
            subscription_end: null,
            daily_orders_used: 0,
            last_order_date: new Date().toISOString().split('T')[0]
        };
        
        const response = await fetch('tables/customers', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(newCustomer)
        });
        
        if (response.ok) {
            const customer = await response.json();
            
            // Increment customer counter
            await incrementCounter('total_customers');
            await incrementCounter('satisfied_customers');
            
            showNotification('Account created successfully! Please login.\nتم إنشاء الحساب بنجاح! الرجاء تسجيل الدخول.', 'success');
            
            setTimeout(() => {
                closeModal('signupModal');
                showModal('loginModal');
                document.getElementById('loginEmail').value = email;
            }, 1500);
        } else {
            throw new Error('Signup failed');
        }
    } catch (error) {
        console.error('Signup error:', error);
        showNotification('Signup failed. Please try again.\nفشل التسجيل. حاول مرة أخرى.', 'error');
    }
}

async function handleAdminLogin(e) {
    e.preventDefault();
    
    const code = document.getElementById('adminCode').value.trim();
    const password = document.getElementById('adminPassword').value;
    
    if (code === ADMIN_CODE && password === ADMIN_PASSWORD) {
        localStorage.setItem('adminAuthenticated', 'true');
        showNotification('Admin access granted\nتم منح صلاحية الأدمن', 'success');
        
        setTimeout(() => {
            window.location.href = 'admin.html';
        }, 1000);
    } else {
        showNotification('Invalid credentials\nبيانات الدخول غير صحيحة', 'error');
        document.getElementById('adminCode').value = '';
        document.getElementById('adminPassword').value = '';
    }
}

// ==========================================
// Geolocation System
// ==========================================
function requestGeolocation() {
    // Check if already granted
    const locationPermission = localStorage.getItem('locationPermission');
    
    if (locationPermission === 'granted') {
        getCurrentLocation();
    } else if (locationPermission !== 'denied') {
        // Request permission
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    localStorage.setItem('locationPermission', 'granted');
                    userLocation = {
                        lat: position.coords.latitude,
                        lng: position.coords.longitude,
                        accuracy: position.coords.accuracy
                    };
                    console.log('📍 Location detected:', userLocation);
                },
                (error) => {
                    console.error('Geolocation error:', error);
                    localStorage.setItem('locationPermission', 'denied');
                }
            );
        }
    }
}

function getCurrentLocation() {
    return new Promise((resolve, reject) => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    userLocation = {
                        lat: position.coords.latitude,
                        lng: position.coords.longitude,
                        accuracy: position.coords.accuracy
                    };
                    resolve(userLocation);
                },
                (error) => {
                    reject(error);
                }
            );
        } else {
            reject(new Error('Geolocation not supported'));
        }
    });
}

// ==========================================
// Counters System
// ==========================================
async function loadCounters() {
    try {
        const response = await fetch('tables/counters?limit=100');
        const data = await response.json();
        
        if (data.data && data.data.length > 0) {
            data.data.forEach(counter => {
                const element = document.querySelector(`[data-counter="${counter.id}"]`);
                if (element) {
                    animateCounter(element, counter.counter_value);
                }
            });
        }
    } catch (error) {
        console.error('Error loading counters:', error);
    }
}

function animateCounter(element, targetValue) {
    let currentValue = 0;
    const increment = targetValue / 50;
    const duration = 2000;
    const stepTime = duration / 50;
    
    const timer = setInterval(() => {
        currentValue += increment;
        if (currentValue >= targetValue) {
            currentValue = targetValue;
            clearInterval(timer);
        }
        element.textContent = Math.floor(currentValue).toLocaleString();
    }, stepTime);
}

async function incrementCounter(counterId) {
    try {
        // Get current counter
        const response = await fetch(`tables/counters/${counterId}`);
        if (response.ok) {
            const counter = await response.json();
            const newValue = counter.counter_value + 1;
            
            // Update counter
            await fetch(`tables/counters/${counterId}`, {
                method: 'PATCH',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({
                    counter_value: newValue
                })
            });
            
            // Update UI
            const element = document.querySelector(`[data-counter="${counterId}"]`);
            if (element) {
                element.textContent = newValue.toLocaleString();
            }
        }
    } catch (error) {
        console.error('Error incrementing counter:', error);
    }
}

async function getCounterValue(counterId) {
    try {
        const response = await fetch(`tables/counters/${counterId}`);
        if (response.ok) {
            const counter = await response.json();
            return counter.counter_value;
        }
    } catch (error) {
        console.error('Error getting counter:', error);
    }
    return 0;
}

// ==========================================
// Utility Functions
// ==========================================
function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#28A745' : type === 'error' ? '#DC3545' : '#17A2B8'};
        color: white;
        padding: 1.5rem 2rem;
        border-radius: 12px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        max-width: 400px;
        animation: slideInRight 0.3s ease-out;
        white-space: pre-line;
        text-align: center;
        font-weight: 600;
    `;
    
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ==========================================
// Smooth Scroll for Navigation Links
// ==========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ==========================================
// Export Functions for Global Access
// ==========================================
window.showModal = showModal;
window.closeModal = closeModal;
window.getCurrentLocation = getCurrentLocation;
window.incrementCounter = incrementCounter;
window.getCounterValue = getCounterValue;
window.showNotification = showNotification;