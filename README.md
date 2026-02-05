Page 1 : Login & Registration

Concepts :
 - Controlled Components & Form Validation
 - Authentication Context (AuthContext)
 - Session Persistence (withCredentials: true)
 - Role-based Redirection

TODO :
 - Create Auth form components with validation
 - Implement `POST /api/auth/login` integration
 - Store user role and session status in Context
 - Configure PrivateRoutes to prevent unauthorized access

Page 2 : Admin - Product Management

Concepts :
 - List Rendering & Data Tables
 - CRUD Operation Patterns
 - Modal/Portal for Create/Edit Forms
 - API Mutation & State Synchronization

TODO :
 - Fetch and display products from `GET /api/admin/products`
 - Implement Add/Edit modal using `POST` and `PUT`
 - Add "Delete" confirmation flow
 - Optimize UI with loading skeletons during fetch

Page 3 : Admin - Order Management

Concepts :
 - Pagination & Server-side Filtering
 - Conditional Styling (Status Badges)
 - Query Parameters for Status Updates
 - Complex Object Mapping (Order Items)

TODO :
 - Build paginated order list from `GET /api/admin/orders`
 - Implement status update dropdown (`PATCH /api/admin/orders/{id}`)
 - Create "Order Details" view to list order items
 - Add search filter by Client ID or Order Date

Page 4 : Admin - Client & Promo Management

Concepts :
 - Reusable Management Layouts
 - Multi-entity CRUD logic
 - Date Formatting & Currency Utilities

TODO :
 - Create Client list and management page
 - Implement Promo Code CRUD (`/api/admin/promocodes`)
 - Build "Hard Delete" toggle for promo codes
 - Ensure proper error handling for duplicate entries

Page 5 : Client - Storefront

Concepts :
 - Grid Layout & Responsive Design
 - Global Cart State Management (CartContext)
 - Search & Filtering Logic
 - Component Memoization for Performance

TODO :
 - Map products to interactive Card components
 - Implement "Add to Cart" logic with quantity tracking
 - Build search bar and category filters
 - Handle "Out of Stock" UI states

Page 6 : Client - Cart & Checkout

Concepts :
 - Derived State (Subtotal/Total calculation)
 - Complex Data Submission (OrderRequestDTO)
 - Async Sequence (Payment -> Order Creation)
 - Multi-step Flow Management

TODO :
 - Build Cart summary with item removal
 - Implement Promo Code application logic
 - Integrate Payment API call (`POST /api/admin/payments`)
 - Submit final order with cart payload to `/api/admin/orders`

Page 7 : Client - My Orders & Profile

Concepts :
 - User-Specific Data Fetching (Portal APIs)
 - Detailed History Tracking
 - Logout & Session Clearance

TODO :
 - Fetch and display user history from `GET /api/me/orders`
 - Create detailed view for past orders
 - Implement Profile page with user info display
 - Build Logout functionality to clear AuthContext and sessionStorage
