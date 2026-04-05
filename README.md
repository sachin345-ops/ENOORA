# ENOORA — Kala Namak Rice E-Commerce Platform

> A premium, heritage-focused full-stack e-commerce web application for marketing and selling GI-tagged Kala Namak Rice.

---

## 🏗️ Architecture Overview

```
ENOORA/
├── backend/          # Spring Boot 3 REST API (Java 17)
│   └── src/main/java/com/kalanamak/
│       ├── controller/   # REST endpoints (8 controllers)
│       ├── domain/       # JPA entities (8 models)
│       ├── dto/          # Data Transfer Objects
│       ├── service/      # Business logic (6 services)
│       ├── repository/   # Spring Data JPA repos
│       ├── security/     # JWT filter & JwtService
│       └── config/       # Security, CORS, App config
├── frontend/         # React 18 + Vite + TypeScript SPA
│   └── src/
│       ├── pages/        # 14 page components
│       ├── components/   # Reusable UI components
│       ├── store/        # Zustand state (auth, cart)
│       ├── services/     # Axios API client
│       └── types/        # TypeScript interfaces
├── docker-compose.yml
└── .env.example
```

---

## 🧰 Tech Stack

| Layer | Technology |
|---|---|
| Backend | Java 17, Spring Boot 3.2, Spring Security (JWT) |
| Database | MySQL 8 (prod) / H2 in-memory (local dev) |
| ORM | Spring Data JPA + Hibernate |
| Migrations | Flyway (disabled by default — uses `ddl-auto=create`) |
| API Docs | SpringDoc OpenAPI 2.2 (Swagger UI) |
| Payments | Razorpay (currently **mock/stub**) |
| Email | Spring Mail (SMTP via Gmail) |
| Frontend | React 18, Vite, TypeScript |
| Styling | TailwindCSS |
| State | Zustand (auth + cart) |
| Data Fetching | React Query (TanStack) |
| Routing | React Router v6 |
| Deploy | Docker / Docker Compose |

---

## 🗃️ Domain Models

| Entity | Key Fields |
|---|---|
| `User` | email, password (bcrypt), fullName, phone, role (ADMIN/CUSTOMER), points, membershipStatus (BASIC/HERITAGE/BRONZE/SILVER/GOLD) |
| `Product` | name, description, price, discountPrice, stock, sku, packSize, origin, nutritionInfo (JSON), imageUrl, isActive |
| `Order` | user/guestEmail, totalAmount, status (PENDING→PAID→PACKED→SHIPPED→DELIVERED/CANCELLED/REFUNDED), paymentMethod (COD/RAZORPAY) |
| `OrderItem` | order, product, quantity, price |
| `Address` | street, city, state, pincode, country |
| `Review` | product, user, rating (1-5), comment, isApproved |
| `ProductImage` | product, imageUrl |
| `BlogPost` | title, content, author, publishedAt |

---

## 🔌 API Endpoints

### Auth — `/api/auth`
| Method | Path | Auth | Description |
|---|---|---|---|
| POST | `/register` | Public | Register new customer |
| POST | `/authenticate` | Public | Login, returns JWT |

### Products — `/api/products`
| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/` | Public | List all active products |
| GET | `/{id}` | Public | Get single product |
| POST | `/` | ADMIN | Create product |
| PUT | `/{id}` | ADMIN | Update product |
| POST | `/upload` | ADMIN | Upload product image ⚠️ *pending* |

### Orders — `/api/orders`
| Method | Path | Auth | Description |
|---|---|---|---|
| POST | `/` | Public | Create order (guest or user) |
| GET | `/{id}` | Public | Get order by ID |
| GET | `/my-orders` | Customer | Get logged-in user's orders |

### Payments — `/api/payments`
| Method | Path | Auth | Description |
|---|---|---|---|
| POST | `/create-order` | Any | Create Razorpay order (**mock**) |
| POST | `/verify` | Any | Verify payment & mark PAID (**mock**) |

### Reviews — `/api/products/{productId}/reviews`
| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/` | Public | List approved reviews for product |
| POST | `/` | Customer | Submit a review |

### Admin — `/api/admin`
| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/products` | ADMIN | All products |
| PATCH | `/products/{id}/stock` | ADMIN | Update stock |
| GET | `/orders` | ADMIN | All orders |
| PATCH | `/orders/{id}/status` | ADMIN | Update order status |
| GET | `/users` | ADMIN | All users |
| GET | `/analytics` | ADMIN | Revenue, orders, users, products sold |

### User — `/api/users`
| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/me` | Customer | Get own profile |
| PUT | `/me` | Customer | Update own profile |

---

## 🖥️ Frontend Pages (Routes)

| Route | Page | Access |
|---|---|---|
| `/` | HomePage | Public |
| `/shop` | ShopPage | Public |
| `/product/:id` | ProductPage | Public |
| `/story` | StoryPage | Public |
| `/club` | MembershipPage | Public |
| `/cart` | CartPage | Public |
| `/checkout` | CheckoutPage | Public |
| `/order-success/:id` | OrderSuccessPage | Public |
| `/login` | LoginPage | Public |
| `/register` | RegisterPage | Public |
| `/forgot-password` | ForgotPasswordPage | Public |
| `/reset-password` | ResetPasswordPage | Public |
| `/account` | AccountPage | Customer |
| `/admin` | AdminDashboard | ADMIN only |

---

## ⚙️ Environment Configuration

### Backend — `application.properties`

> **To change database, payment provider, or mail: only edit `application.properties` or set environment variables.**

```properties
# --- Database (MySQL) ---
spring.datasource.url=jdbc:mysql://localhost:3306/enoora_db
spring.datasource.username=root
spring.datasource.password=root

# --- JWT ---
# Set via env var for production:
application.security.jwt.secret=${JWT_SECRET:<base64-secret>}
application.security.jwt.expiration=86400000          # 1 day
application.security.jwt.refresh-token.expiration=604800000  # 7 days

# --- Razorpay ---
razorpay.key.id=${RAZORPAY_KEY_ID:rzp_test_placeholder}
razorpay.key.secret=${RAZORPAY_KEY_SECRET:rzp_secret_placeholder}

# --- SMTP Email ---
spring.mail.host=${SMTP_HOST:smtp.gmail.com}
spring.mail.username=${SMTP_USERNAME:user}
spring.mail.password=${SMTP_PASSWORD:pass}

# --- File Upload ---
spring.servlet.multipart.max-file-size=10MB
```

### Docker — `.env.example`

Copy `.env.example` → `.env` and fill in production values before running Docker Compose.

---

## 🚀 Getting Started

### Prerequisites
- Java 17+
- Node.js 18+
- MySQL 8 (or use Docker)

### 1. Backend (Spring Boot — MySQL mode)

```bash
# Windows (portable Maven included)
.\apache-maven-3.9.6\bin\mvn.cmd spring-boot:run -f backend/pom.xml
```

- API: `http://localhost:8080/api`
- Swagger UI: `http://localhost:8080/swagger-ui.html`

> **Note:** `spring.jpa.hibernate.ddl-auto=create` — tables are auto-created on first run.  
> Switch to `validate` or enable Flyway for production.

### 2. Frontend (React + Vite)

```bash
cd frontend
npm install
npm run dev
```

- App: `http://localhost:5173`

### 3. Docker (Full stack with MySQL)

```bash
docker-compose up --build
```

---

## 🔐 Security

- All admin endpoints require `ROLE_ADMIN` via `@PreAuthorize`.
- JWT is validated on every request via `JwtAuthenticationFilter`.
- Passwords are hashed with BCrypt.
- CORS is configured in `ApplicationConfig` — update allowed origins for production.

---

## ✅ Feature Status

| Feature | Status |
|---|---|
| Product catalog (list, detail) | ✅ Done |
| Cart (Zustand, client-side) | ✅ Done |
| Checkout (COD + Razorpay) | ✅ UI done — Razorpay is **mock** |
| User Auth (register/login/JWT) | ✅ Done |
| Forgot / Reset Password | ✅ UI done — email sends via SMTP |
| Product Reviews | ✅ Done (auto-approved) |
| Order Tracking | ✅ Done |
| Admin Dashboard | ✅ Done (products, orders, users, analytics) |
| Product Image Upload | ⚠️ Endpoint stub — DI not wired |
| Razorpay (real) | ⚠️ Mock only — needs real SDK integration |
| Membership / Loyalty Points | ⚠️ UI exists — no backend logic yet |
| Blog / Story | ⚠️ Domain model exists — no API yet |
| Flyway Migrations | ⚠️ Disabled — running `ddl-auto=create` |
| Email Notifications | ⚠️ Service exists — not triggered from Order flow |

---

## 📁 Key Files Quick-Reference

| File | Purpose |
|---|---|
| `backend/src/main/resources/application.properties` | All backend config (DB, JWT, Razorpay, Mail) |
| `backend/pom.xml` | Maven dependencies & build config |
| `frontend/src/App.tsx` | Route definitions |
| `frontend/src/store/authStore.ts` | Auth state (Zustand) |
| `frontend/src/services/api.ts` | Axios base config |
| `docker-compose.yml` | Service orchestration (MySQL + backend + frontend) |
| `.env.example` | Template for production env vars |
