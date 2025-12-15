# 🚀 Etlob Ya Fandem - Professional Delivery Service Platform
## اطلب يا فندم - منصة خدمات التوصيل الاحترافية

**A complete, bilingual (English/Arabic), professional delivery ordering platform with real-time tracking, subscription management, and comprehensive admin controls.**

---

## 📋 Table of Contents

1. [Project Overview](#project-overview)
2. [Features Completed](#features-completed)
3. [Technology Stack](#technology-stack)
4. [Project Structure](#project-structure)
5. [Database Schema](#database-schema)
6. [User Guide](#user-guide)
7. [Admin Guide](#admin-guide)
8. [API Endpoints](#api-endpoints)
9. [Future Enhancements](#future-enhancements)
10. [Credits](#credits)

---

## 🎯 Project Overview

**Etlob Ya Fandem** is a comprehensive delivery service platform that allows customers to order anything from supermarkets, pharmacies, electronics stores, and more. The platform features:

- **Bilingual Interface**: Every element displays both English and Arabic simultaneously
- **Automatic Geolocation**: Detects customer location automatically
- **Subscription System**: Monthly subscription (200 EGP) with 3 daily orders
- **Real-time Tracking**: Track orders from pending to completed
- **Admin Panel**: Complete control over orders, customers, reviews, and analytics
- **WhatsApp Integration**: Send orders directly to WhatsApp
- **Excel Export**: Export all data to Excel spreadsheets
- **Print Functionality**: Print orders for delivery
- **Live Counters**: Persistent statistics that only increase

---

## ✅ Features Completed

### 🌟 Core Features

#### 1. **Bilingual Landing Page**
- **Hero Section**: Beautiful hero image with compelling marketing copy
- **Service Showcase**: Display all available services (supermarket, pharmacy, electronics, etc.)
- **Pricing Information**: Clear monthly subscription details (200 EGP/month)
- **Working Hours Display**: 
  - Regular: 9:00 AM - 12:00 AM (standard pricing)
  - Special: 12:00 AM - 9:00 AM (premium pricing)
- **Weight Policy**: 0-20 KG standard, 20+ KG premium pricing
- **Live Statistics**: Real-time counters for customers, orders, and satisfaction
- **Contact Section**: Direct links to WhatsApp, Facebook, Messenger for both engineers

#### 2. **User Authentication System**
- **Signup**: Create new customer accounts
- **Login**: Secure customer authentication
- **Session Management**: Persistent login with localStorage
- **Profile Management**: Update personal information and password

#### 3. **Customer Dashboard** (`dashboard.html`)
- **Overview Section**:
  - Order statistics (total, completed, in-progress, pending)
  - Subscription status display
  - Recent orders list
  
- **New Order Section**:
  - Order details form
  - Weight selection (0-5kg, 5-10kg, 10-20kg, 20+kg)
  - Automatic location detection and attachment
  - Order type detection (regular/special based on time)
  - Daily order limit tracking (3 orders for subscribers)
  
- **My Orders Section**:
  - Filter by status (all, completed, in-progress, pending, cancelled)
  - Detailed order cards with status, date, weight, location
  - Real-time order tracking
  
- **Subscription Management**:
  - Activate monthly subscription
  - View subscription details and days remaining
  - Track daily order usage (X/3 orders)
  
- **Reviews Section**:
  - Submit ratings (1-5 stars)
  - Write review comments
  - View personal review history
  
- **Profile Settings**:
  - Update name, email, phone
  - Change password

#### 4. **Admin Panel** (`admin.html`)
**Access**: Triple-click on logo → Enter Code: `202510040` / Password: `poiulkjhm`

- **Overview Dashboard**:
  - Total customers
  - Total orders
  - Completed orders
  - Pending orders
  - Total reviews
  - Pending complaints
  - Recent orders display
  
- **Order Management**:
  - View all orders with filtering (all, pending, in-progress, completed, cancelled)
  - Edit order details and status
  - Mark orders as completed
  - Delete orders
  - View customer info and contact details
  - Open location in Google Maps
  - Send order details to WhatsApp
  - Print single order
  - Print all orders
  - Export orders to Excel
  
- **Customer Management**:
  - View all customers
  - See subscription status
  - Track daily order usage
  - Delete customers
  - Export customers to Excel
  
- **Reviews Management**:
  - View all customer reviews
  - See ratings and comments
  - Delete reviews
  - Export reviews to Excel
  
- **Complaints Management**:
  - View pending and resolved complaints
  - Mark complaints as resolved
  - Delete complaints
  
- **Counter Management**:
  - View live counters
  - Manually increment counters
  - Persistent counters that never decrease
  
- **Export Functions**:
  - Export all data to single Excel file
  - Export orders separately
  - Export customers separately
  - Export reviews separately
  
- **Print Functions**:
  - Print single order with details
  - Print all orders as comprehensive report

#### 5. **Geolocation System**
- **One-time Permission Request**: Ask for location access once
- **Automatic Detection**: Detect customer location automatically
- **Location Storage**: Remember permission status
- **Manual Update**: Button to refresh location
- **Google Maps Integration**: Open location in Google Maps

#### 6. **Persistent Database System**
- **Never Delete Data**: All data is preserved permanently
- **Live Counters**: Statistics that only increase
- **Automatic Increments**: Counters update with each action
- **Data Integrity**: All relationships maintained

#### 7. **WhatsApp Integration**
- **Order Notifications**: Send order details to Engineer Youssef Samy
- **Formatted Messages**: Professional message templates
- **Location Sharing**: Include Google Maps link
- **Order Details**: Complete order information

#### 8. **Excel Export System**
- **Comprehensive Export**: All tables in one workbook
- **Separate Exports**: Individual table exports
- **Formatted Data**: Clean, readable spreadsheets
- **Timestamp**: Files named with date

#### 9. **Print System**
- **Professional Layout**: Clean print templates
- **Single Order Print**: Print individual orders
- **Bulk Print**: Print all orders in one report
- **Print Preview**: Open in new window before printing

---

## 🛠️ Technology Stack

### Frontend
- **HTML5**: Semantic markup
- **CSS3**: Modern styling with custom properties
- **JavaScript (ES6+)**: Modern JavaScript features
- **Font Awesome 6**: Professional icons
- **Google Fonts**: Poppins (English), Cairo (Arabic)

### Backend/Database
- **RESTful Table API**: Built-in persistent database
- **localStorage**: Session management
- **Fetch API**: Asynchronous data operations

### Libraries
- **SheetJS (xlsx)**: Excel file generation
- **Browser Geolocation API**: Location detection
- **WhatsApp Web API**: Message integration

### Design Principles
- **Responsive Design**: Mobile-first approach
- **Accessibility**: WCAG compliant
- **Performance**: Optimized loading
- **UX/UI**: Modern, intuitive interface

---

## 📁 Project Structure

```
etlob-ya-fandem/
│
├── index.html              # Main landing page (bilingual)
├── dashboard.html          # Customer dashboard
├── admin.html             # Admin control panel
│
├── css/
│   ├── style.css          # Global styles and landing page
│   ├── dashboard.css      # Dashboard-specific styles
│   └── admin.css          # Admin panel styles
│
├── js/
│   ├── main.js            # Core functionality, auth, counters
│   ├── dashboard.js       # Customer dashboard logic
│   └── admin.js           # Admin panel logic
│
└── README.md              # This file
```

---

## 💾 Database Schema

### 1. **customers** Table
| Field | Type | Description |
|-------|------|-------------|
| id | text | Unique customer ID (UUID) |
| full_name | text | Customer full name |
| email | text | Customer email address |
| phone | text | Customer phone number |
| password | text | Customer password (should be hashed in production) |
| subscription_status | text | 'active' or 'inactive' |
| subscription_start | datetime | Subscription start date |
| subscription_end | datetime | Subscription end date |
| daily_orders_used | number | Number of orders used today |
| last_order_date | text | Last order date (for daily reset) |

### 2. **orders** Table
| Field | Type | Description |
|-------|------|-------------|
| id | text | Unique order ID (UUID) |
| customer_id | text | Reference to customer |
| customer_name | text | Customer name |
| customer_phone | text | Customer phone |
| order_details | rich_text | Order description |
| order_weight | text | Weight category |
| location_lat | text | Latitude |
| location_lng | text | Longitude |
| location_address | text | Full address string |
| status | text | 'pending', 'in_progress', 'completed', 'cancelled' |
| order_type | text | 'regular' or 'special' |
| order_date | datetime | Order creation timestamp |
| delivery_date | datetime | Order delivery timestamp |

### 3. **reviews** Table
| Field | Type | Description |
|-------|------|-------------|
| id | text | Unique review ID (UUID) |
| customer_id | text | Reference to customer |
| customer_name | text | Customer name |
| rating | number | Rating (1-5) |
| comment | rich_text | Review comment |
| review_date | datetime | Review timestamp |

### 4. **counters** Table
| Field | Type | Description |
|-------|------|-------------|
| id | text | Counter ID |
| counter_name | text | Counter display name |
| counter_value | number | Counter value (only increases) |

**Initial Counters**:
- `total_customers`: Total registered customers
- `total_orders`: Total orders placed
- `completed_orders`: Total completed orders
- `satisfied_customers`: Customers with 4+ star ratings

### 5. **complaints** Table
| Field | Type | Description |
|-------|------|-------------|
| id | text | Unique complaint ID (UUID) |
| customer_id | text | Reference to customer |
| customer_name | text | Customer name |
| complaint_text | rich_text | Complaint details |
| status | text | 'pending' or 'resolved' |
| complaint_date | datetime | Complaint timestamp |

---

## 👥 User Guide

### For Customers

#### 1. **Getting Started**
1. Open the website homepage
2. Click **Sign Up** button
3. Fill in your details (name, email, phone, password)
4. Click **Create Account**
5. Login with your email and password

#### 2. **Placing an Order**
1. Login to your account
2. Go to **New Order** section
3. Describe what you want to order
4. Select weight category
5. Location is detected automatically
6. Click **Place Order**
7. Order is sent to WhatsApp automatically

#### 3. **Tracking Orders**
1. Go to **My Orders** section
2. Filter by status:
   - **Pending**: Order received, not started
   - **In Progress**: Order being processed
   - **Completed**: Order delivered
3. View order details and timeline

#### 4. **Managing Subscription**
1. Go to **Subscription** section
2. Click **Activate Subscription**
3. Pay 200 EGP monthly
4. Enjoy 3 daily orders with free delivery
5. View subscription status and remaining days

#### 5. **Leaving Reviews**
1. Go to **Reviews** section
2. Select rating (1-5 stars)
3. Write your experience
4. Click **Submit Review**

#### 6. **Updating Profile**
1. Go to **Profile Settings**
2. Update name, email, or phone
3. Change password if needed
4. Click **Save Changes**

---

## 👨‍💼 Admin Guide

### Accessing Admin Panel

**Method 1**: Triple-click the logo on homepage
**Method 2**: Navigate to `admin.html` directly

**Credentials**:
- **Admin Code**: `202510040`
- **Password**: `poiulkjhm`

### Admin Features

#### 1. **Dashboard Overview**
- View all statistics at a glance
- See recent orders
- Monitor pending items

#### 2. **Managing Orders**
- **View**: See all orders with filtering
- **Edit**: Update order details and status
- **Complete**: Mark orders as delivered
- **Delete**: Remove orders (permanent)
- **Location**: Open in Google Maps
- **WhatsApp**: Send order to Engineer Youssef Samy
- **Print**: Print order details
- **Export**: Export to Excel

#### 3. **Managing Customers**
- View all registered customers
- See subscription status
- Track order usage
- Delete customers
- Export customer data

#### 4. **Managing Reviews**
- View all customer reviews
- Monitor ratings and feedback
- Delete inappropriate reviews
- Export reviews data

#### 5. **Handling Complaints**
- View pending complaints
- Mark as resolved
- Delete complaints

#### 6. **Counter Management**
- View live statistics
- Manually increment counters
- Monitor platform growth

#### 7. **Export Functions**
**Export All Data**:
- Creates Excel workbook with multiple sheets
- Includes orders, customers, reviews
- Named with timestamp

**Export Individual Tables**:
- Export orders only
- Export customers only
- Export reviews only

#### 8. **Print Functions**
**Print Single Order**:
- Professional layout
- All order details
- Ready for delivery

**Print All Orders**:
- Comprehensive report
- All orders listed
- Statistics included

---

## 🔌 API Endpoints

The platform uses RESTful Table API with relative URLs:

### Orders
- `GET tables/orders` - List all orders
- `GET tables/orders/{id}` - Get specific order
- `POST tables/orders` - Create new order
- `PATCH tables/orders/{id}` - Update order
- `DELETE tables/orders/{id}` - Delete order

### Customers
- `GET tables/customers` - List all customers
- `GET tables/customers/{id}` - Get specific customer
- `POST tables/customers` - Create new customer
- `PATCH tables/customers/{id}` - Update customer
- `DELETE tables/customers/{id}` - Delete customer

### Reviews
- `GET tables/reviews` - List all reviews
- `POST tables/reviews` - Create new review
- `DELETE tables/reviews/{id}` - Delete review

### Counters
- `GET tables/counters` - List all counters
- `GET tables/counters/{id}` - Get specific counter
- `PATCH tables/counters/{id}` - Update counter value

### Complaints
- `GET tables/complaints` - List all complaints
- `POST tables/complaints` - Create new complaint
- `PATCH tables/complaints/{id}` - Update complaint
- `DELETE tables/complaints/{id}` - Delete complaint

**Query Parameters**:
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 100)
- `search`: Search term
- `sort`: Sort field

---

## 🎨 Design Features

### Bilingual Display
Every text element shows both languages simultaneously:
```html
<span class="en">English Text</span>
<span class="ar">النص العربي</span>
```

### Color Scheme
- **Primary**: #FF6B35 (Orange) - Action, buttons, highlights
- **Secondary**: #004E89 (Blue) - Trust, professionalism
- **Success**: #28A745 (Green) - Completed, success states
- **Warning**: #FFC107 (Yellow) - Alerts, special notices
- **Danger**: #DC3545 (Red) - Errors, delete actions

### Typography
- **English**: Poppins (modern, clean)
- **Arabic**: Cairo (clear, readable)

### Responsive Breakpoints
- Desktop: 992px+
- Tablet: 768px - 991px
- Mobile: < 768px

---

## 🚀 Future Enhancements

### Not Yet Implemented
1. **Payment Gateway Integration**
   - Vodafone Cash API
   - Credit card payments
   - Payment history

2. **Real-time Notifications**
   - Push notifications for order status
   - Email notifications
   - SMS alerts

3. **Advanced Analytics**
   - Revenue reports
   - Customer behavior analysis
   - Popular items tracking

4. **Multi-language Switcher**
   - Toggle between languages
   - RTL support for full Arabic

5. **Mobile Apps**
   - iOS application
   - Android application

6. **Delivery Driver Panel**
   - Driver dashboard
   - Route optimization
   - Delivery status updates

7. **Customer Support Chat**
   - Live chat system
   - Chatbot integration
   - Support ticket system

8. **Loyalty Program**
   - Points system
   - Rewards and discounts
   - Referral bonuses

---

## 📞 Contact Information

### Chief Executive Officer
**Engineer Youssef Samy** / المهندس يوسف سامي
- WhatsApp: +201234567890
- Facebook: [Link to profile]
- Messenger: [Link to messenger]

### Technical Director
**Engineer Mahmoud Helal** / المهندس محمود هلال
- WhatsApp: +201234567891
- Facebook: [Link to profile]
- Messenger: [Link to messenger]

---

## 💳 Payment Methods

- **Cash on Delivery** / الدفع عند الاستلام
- **Vodafone Cash**

---

## 📄 License & Credits

**Designed by**: Engineer Mahmoud Helal / المهندس محمود هلال  
**CEO**: Engineer Youssef Samy / المهندس يوسف سامي  
**Year**: 2026  
**Copyright**: © 2026 Etlob Ya Fandem. All rights reserved.

---

## 🔐 Security Notes

**Important for Production Deployment**:

1. **Password Hashing**: Current implementation stores passwords in plain text. Implement bcrypt or similar hashing before production.

2. **Admin Credentials**: Change default admin credentials:
   - Current Code: `202510040`
   - Current Password: `poiulkjhm`

3. **API Security**: Implement proper authentication tokens for API calls.

4. **HTTPS**: Deploy with SSL certificate for secure connections.

5. **Input Validation**: Add server-side validation for all user inputs.

6. **Rate Limiting**: Implement rate limiting to prevent abuse.

---

## 📊 Current Statistics

- **Total Customers**: Dynamic (starts at 0)
- **Total Orders**: Dynamic (starts at 0)
- **Completed Orders**: Dynamic (starts at 0)
- **Satisfied Customers**: Dynamic (starts at 0)

All counters update automatically and persist permanently.

---

## 🎯 Success Metrics

The platform is designed to track:
- Customer acquisition rate
- Order completion rate
- Customer satisfaction (via ratings)
- Subscription conversion rate
- Daily active users
- Average order value
- Delivery success rate

---

## 🌐 Deployment

**To Deploy**:
1. Upload all files to web server
2. Ensure database API is accessible
3. Update WhatsApp phone numbers in `js/main.js`
4. Update social media links in `index.html`
5. Test all functionality
6. Launch!

**Recommended Hosting**:
- Static site hosting (Netlify, Vercel, GitHub Pages)
- Or traditional web hosting with HTTPS

---

## 📝 Version History

**Version 1.0** (Current)
- Initial release
- Complete bilingual interface
- Customer and admin panels
- Order management system
- Subscription system
- Geolocation integration
- WhatsApp integration
- Excel export functionality
- Print functionality
- Live persistent counters

---

## 🤝 Support

For technical support or inquiries:
- Contact Engineer Mahmoud Helal (Technical Director)
- Contact Engineer Youssef Samy (CEO)

---

**Made with ❤️ for delivering happiness to your doorstep!**  
**صُنع بحب لتوصيل السعادة لباب بيتك!**