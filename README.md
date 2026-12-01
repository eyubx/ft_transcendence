*This project has been created as part of the 42 curriculum by aessaadi, amsaq, monabati, hdazia, zalaksya*

# Ordex

## Description

**Ordex** is a restaurant ordering and operations platform that connects diners with restaurant staff through a single web application.

Diners can browse the restaurant menu, customize products with available supplements, place dine-in or takeaway orders, and follow their order status without creating an account. Restaurant employees sign in to role-specific workspaces to manage kitchen orders, tables, payments, invoices, products, ingredients, suppliers, and stock.

Ordex is built around separate workflows for menu and ordering, kitchen operations, cashier operations, inventory management, and staff administration. It also includes a menu assistant powered by a Retrieval-Augmented Generation (RAG) service and real-time order updates delivered to connected clients.

### Key features

- **Menu and ordering:** Browse categories and products, select supplements, manage a cart, place dine-in or takeaway orders, and follow order status.
- **Kitchen workspace:** Review incoming orders and manage their preparation lifecycle, including accepting, finishing, failing, burning an item, or cancelling an order.
- **Cashier workspace:** Manage tables and bills, record payments, mark orders as served, review shift and recent-order reports, export CSV data, and print bills.
- **Inventory management:** Manage ingredients, products, categories, suppliers, and supplements; inspect stock movements, inventory statistics, and ingredients approaching expiration.
- **Staff management:** Register and onboard staff, authenticate securely, manage roles and permissions, switch accounts, use PIN locking, and manage staff profiles.
- **Menu assistant:** Ask questions about restaurant information and the menu. The separate RAG service retrieves relevant context and streams generated answers to the frontend.
- **Live order updates:** Send order-status changes to connected frontend clients using Server-Sent Events (SSE).

## Instructions

### Prerequisites

- Docker Engine with the Docker Compose plugin
- A Gemini API key for the RAG service
- OpenSSL to generate local secrets

Node.js and pnpm are only required when running the frontend outside Docker. The versions used by the frontend are Node.js `22.23.1` and pnpm `12.18.0`.

### Configure the environment

Create a root `.env` file from the example:

```sh
cp .env.example .env
```

Generate values for the application secrets:

```sh
openssl rand -base64 32  # JWT_SECRET
openssl rand -hex 32     # RAG_SHARED_SECRET
```

Set the required values in `.env`: `APP_URL`, `JWT_SECRET`, `RAG_SHARED_SECRET`, `GEMINI_API_KEY`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`, `RAG_DB_NAME`, `RAG_DB_USER`, and `RAG_DB_PASSWORD`. Use the same `RAG_SHARED_SECRET` for the backend and RAG service. The checked-in `.env.example` lists the remaining options and defaults. Do not commit `.env`.

### Build and run

From the repository root:

```sh
make up
```

This runs `docker compose up --build -d`. The equivalent direct command is:

```sh
docker compose up --build -d
```

| Service | Address |
| --- | --- |
| Application | <https://localhost:8443> |
| Mailpit email inbox (for dev)| <http://localhost:8025> |



The web proxy creates a self-signed TLS certificate during its image build, so a browser certificate warning is expected on first access. The application API is available under `/api` through the same HTTPS origin.

### First-time setup

On a fresh database:

1. Open the application and select **Request an account** to create the first manager account.
2. Open the setup email in Mailpit at <http://localhost:8025>.
3. Follow the setup flow to create the manager's password and PIN.
4. Use the manager account to approve later signup requests.

To create restaurant tables automatically when the table list is empty, set `INITIAL_TABLE_COUNT` to a value from `1` to `1000`. Its default value is `0`, which does not create tables automatically.

### Stop the stack

```sh
make down
```

This removes the containers and network while retaining named data volumes. To remove the volumes too:

```sh
make fclean
```

`make re` removes the volumes and rebuilds and starts the stack.

## Resources

### Project and technology references

- [React documentation](https://react.dev/)
- [TypeScript documentation](https://www.typescriptlang.org/docs/)
- [Vite documentation](https://vite.dev/guide/)
- [Spring Boot documentation](https://docs.spring.io/spring-boot/index.html)
- [Spring Data JPA documentation](https://docs.spring.io/spring-data/jpa/reference/)
- [Spring Security documentation](https://docs.spring.io/spring-security/reference/)
- [PostgreSQL documentation](https://www.postgresql.org/docs/)
- [Docker Compose documentation](https://docs.docker.com/compose/)
- [Nginx documentation](https://nginx.org/en/docs/)
- [FastAPI documentation](https://fastapi.tiangolo.com/)
- [pgvector documentation](https://github.com/pgvector/pgvector)
- [Gemini API documentation](https://ai.google.dev/gemini-api/docs)

### AI Usage and Assistance

AI tools were used throughout the development of this project to support productivity, improve code quality, and streamline the development process.

#### The use of AI included:

- Documentation: Assisting in writing, organizing, and improving this README file.
- Business Logic Development: Helping design, refine, and upgrade the application's business logic.
- Feature Enhancement: Supporting the improvement and optimization of existing functionalities.
- Problem Solving: Assisting with identifying potential issues and suggesting solutions during development.
- Task Automation: Using AI to reduce repetitive and tedious tasks, saving development time and improving overall efficiency.

AI was used as an assistance tool throughout the project. All generated suggestions and modifications were reviewed and adapted to fit the project's requirements.

### Team information

| Login | Assigned role | Responsibilities |
| --- | --- | --- |
| `aessaadi` | Technical Lead | Oversees technical direction; works on staff authentication, secure login, user-account administration, role-based access control (RBAC), employee onboarding, and integration of the Python RAG service. |
| `amsaq` | Project Manager | Coordinates project work; develops inventory and ingredient management, stock tracking and movement monitoring, dashboard development, data visualization, and the UI/UX design system. |
| `hdazia` | Product Owner | Defines and prioritizes cashier-related requirements; develops table management and validation, payment processing, transaction management, invoice generation, billing, and cashier operations. |
| `monabati` | Developer | Develops the kitchen order queue and workflow, meal-preparation scheduling and progress tracking, order processing, real-time order-status updates, and the kitchen staff interface. |
| `zalaksya` | Developer | Develops menu browsing and navigation, shopping-cart management, order placement and processing, order-status tracking, the customer-facing interface, and integration of the AI-powered menu assistant. |

### Work organization

The team follows a collaborative and distributed development approach in which each member is responsible for developing both the frontend and backend of their assigned module. Each team member independently handles the user interface (UI/UX), frontend implementation, backend logic, database integration, and API development to ensure that their module functions as a complete and independent component. This approach promotes individual responsibility, parallel development, efficient task distribution, and better coordination between team members while ensuring that all modules are properly integrated into one unified system.

### Tools and communication

| Area | Tool or practice |
| --- | --- |
| Version control and code review | Git and GitHub branches/pull requests |
| Planning and task tracking | Notion |
| Meeting cadence | Weekly meetings |
| Communication | Discord and WhatsApp |

## Technical Stack

| Area | Technologies | Reason for the choice |
| --- | --- | --- |
| Frontend | React 19, TypeScript, Vite, Tailwind CSS, React Router, TanStack Query, Zustand | React provides reusable UI components; TypeScript adds static type checking; Vite supports the frontend development and build workflow; Tailwind CSS provides utility-based styling; React Router handles navigation; TanStack Query manages server state and API data; Zustand provides lightweight shared client state. |
| Main backend | Java 21, Spring Boot 4, Spring Data JPA, Spring Security | Java and Spring provide the main REST API, application services, persistence integration, authentication, authorization, and role-based access control. |
| Main database | PostgreSQL 17 | A relational database fits the application's connected entities and transactional workflows, including orders, payments, staff, products, and inventory. |
| RAG service | Python, FastAPI, Google Gemini API | Python and FastAPI provide a separate API service for retrieval and generation. Gemini is used for the menu-assistant generation and embedding workflow described by the project. |
| RAG vector store | PostgreSQL 17 with pgvector | Stores embedded menu and FAQ content and supports vector similarity search for retrieval. |
| Web proxy and TLS | Nginx | Provides reverse-proxy routing, HTTPS termination, and delivery of frontend assets and backend API requests. |
| Local email testing | Mailpit | Captures development emails so signup and account-setup flows can be tested without sending real emails. |
| Container orchestration | Docker Compose | Defines and runs the application services and their dependencies together in a reproducible environment. |

The frontend is a client-side single-page application that uses React Router. The main application API is provided by Spring Boot. The Python/FastAPI RAG service runs separately and uses its own PostgreSQL database with pgvector. Nginx provides the web entry point for the application.

## Database Schema

The main application database is PostgreSQL. JPA entities are in `backend/src/main/java/com/ordex/backend/common/entity`; Hibernate is configured with `ddl-auto: update`. There are no checked-in SQL migration files, so the database schema is managed from these entity definitions at startup.

The diagram below shows the principal entities and their relationships. It is a high-level representation.

```mermaid
erDiagram
    STAFF_ACCOUNTS ||--|| USERS : authenticates
    STAFF_ACCOUNTS ||--o| USER_PROFILES : has
    STAFF_ACCOUNTS ||--o{ SESSIONS : serves
    STAFF_ACCOUNTS ||--o{ ORDERS : handles
    USERS ||--o{ REFRESH_TOKENS : owns
    USERS ||--o{ FRIENDS : requester_or_recipient
    RESTAURANT_TABLES o|--o{ SESSIONS : hosts
    RESTAURANT_TABLES o|--o{ ORDERS : receives
    SESSIONS ||--o{ ORDERS : groups
    ORDERS ||--o{ ORDER_ITEMS : contains
    PRODUCTS ||--o{ ORDER_ITEMS : ordered_as
    CATEGORIES ||--o{ PRODUCTS : categorizes
    ORDER_ITEMS ||--o{ ORDER_ITEM_SUPPLEMENTS : includes
    SUPPLEMENT_PRODUCTS ||--o{ ORDER_ITEM_SUPPLEMENTS : selected_as
    SUPPLEMENTS ||--o{ SUPPLEMENT_PRODUCTS : offers
    PRODUCTS ||--o{ SUPPLEMENT_PRODUCTS : allows
    INGREDIENT_CATEGORIES ||--o{ INGREDIENTS : categorizes
    SUPPLIERS ||--o{ INGREDIENTS : supplies
    INGREDIENTS ||--o{ INGREDIENT_PRODUCTS : used_in
    PRODUCTS ||--o{ INGREDIENT_PRODUCTS : recipe
    INGREDIENTS ||--o{ INGREDIENT_MOVEMENTS : tracks
```

### Main database tables and key fields

| Table/entity | Key fields and entity types | Relationships |
| --- | --- | --- |
| `users` (`User`) | `id: Long`, `username: String`, `email: String`, `password: String`, `pendingApproval: boolean`, `pinLocked: boolean` | One-to-one with `staff_accounts`; one-to-many with `refresh_tokens`; friend requests refer to users |
| `staff_accounts` (`StaffAccount`) | `id: Long`, `enabled: boolean`, `role: UserRole` (stored as an enum string) | One-to-one with `users` and `user_profiles`; referenced by sessions and orders |
| `user_profiles` (`UserProfile`) | `id: Long`, `firstName: String`, `lastName: String`, `avatarPath: String` | One-to-one with `staff_accounts` |
| `refresh_tokens` (`RefreshToken`) | `id: Long`, `token: String` (mapped to `token_hash`), `expiresAt: Instant`, `revokedAt: Instant` | Many-to-one with `users` |
| `friends` (`Friend`) | `id: Long`, `accepted: boolean` | Requester and recipient each reference `users` |
| `restaurant_tables` (`RestaurantTable`) | `id: Long`, `name: String`, `status: Boolean`, `needAttention: Boolean` | A table can have sessions and dine-in orders |
| `sessions` (`Session`) | `id: Long`, `startedAt: LocalDateTime`, `endedAt: LocalDateTime` | Many-to-one with waiter `staff_accounts` and optionally with `restaurant_tables`; one-to-many with orders |
| `orders` (`Order`) | `id: Long`, `status: OrderStatus`, `type: OrderType`, `rating: Integer`, `paidAmount: BigDecimal`, `paidAt: LocalDateTime` | Many-to-one with `sessions`, optionally with `restaurant_tables`, and optionally with chef/cashier `staff_accounts`; one-to-many with order items |
| `order_items` (`OrderItem`) | `id: Long`, `price: BigDecimal`, `quantity: long`, `note: String` | Many-to-one with `orders` and `products`; one-to-many with selected supplements |
| `order_item_supplements` (`OrderItemSupplement`) | `id: Long`, `price: BigDecimal` | Many-to-one with `order_items` and `supplement_product` |
| `categories` / `products` | Category: `id: Long`, `title: String`; product: `id: Long`, `title: String`, `description: String`, `price: BigDecimal`, `image: String` | Each product belongs to a category |
| `supplements` / `supplement_product` | Supplement: `id: Long`, `title: String`, `price: BigDecimal`; link: `id: Long`, `status: Boolean`, `price: BigDecimal` | Link table associates products and supplements |
| `ingredient_categories` / `suppliers` | `id: Long`, title/name fields are `String` | Each ingredient references one ingredient category and one supplier |
| `ingredients` | `id: Long`, `name: String`, quantities/prices: `BigDecimal`, `unit: IngredientUnit`, `expirationDate: LocalDate`, `active: Boolean` | Linked to category and supplier; joined to products through `ingredient_product`; tracked by movements |
| `ingredient_product` (`IngredientProduct`) | `id: Long`, `requiredAmount: BigDecimal` | Joins ingredients to products and stores recipe quantities |
| `ingredient_mouvements` (`IngredientMovement`) | `id: Long`, `movementType: MovementType`, `quantityChange: BigDecimal`, `price: BigDecimal`, `createdAt: LocalDateTime` | Many-to-one with an ingredient and optionally with the creating user |
| `notifications` (`Notification`) | `id: Long`, `title: String`, `type: String`, `read: Boolean`, `role: UserRole` | Notifications are associated with a staff role |

The RAG database is separate from the main application database:

| Table | Key fields and PostgreSQL types | Purpose |
| --- | --- | --- |
| `chunks` | `id bigint`, `source_type text`, `source_key text`, `content text`, `content_hash text`, `embedding_model text`, `embedding vector(768)` | Stores embedded FAQ and menu content; `(source_type, source_key)` is unique |
| `chat_messages` | `id bigint`, `session_id bigint`, `user_id bigint`, `role text`, `content text`, `created_at timestamptz` | Stores user and assistant chat history |

## Features List

| Feature | Main contributor(s) | Functionality documented in the project |
| --- | --- | --- |
| Menu and ordering | `zalaksya` | Browse menu categories and products, select supplements, manage a cart, create table sessions, place orders, and view order status. |
| Kitchen workspace | `monabati` | View new, accepted, and finished orders; accept, finish, fail, burn an item, or cancel an order. |
| Cashier workspace | `hdazia` | View tables, bills, and orders; record payments; mark orders as served; inspect shift and recent-order reports; export CSV data; and print bills. |
| Stock and inventory | `amsaq` | Manage ingredients, products, categories, suppliers, and supplements; inspect stock movements, inventory statistics, and expiring ingredients; view inventory and restaurant operational statistics. |
| Staff accounts and permissions | `aessaadi` | Signup, login, onboarding, account switching, PIN lock/unlock, profile editing, avatars, friends, online status, role-based access, and manager account administration. |
| Menu assistant / RAG | `aessaadi` (RAG), `zalaksya` (menu integration) | Retrieve relevant restaurant FAQ and menu content using Gemini embeddings/generation and pgvector; stream assistant answers to the frontend. |
| Live order updates | `hdazia`, `monabati`, `zalaksya` | Send order-status updates to connected frontend clients using Server-Sent Events (SSE). |

### Modules

| Module | Level | Points | Ordex implementation described in the project |
| --- | --- | ---: | --- |
| Frontend and backend frameworks (Web) | Major | 2 | React is used for the frontend and Spring Boot for the main backend API. |
| Standard user management and authentication (User Management) | Major | 2 | Staff edit their first and last name and upload an avatar (a default avatar is used when none is set). Each user has a profile page showing their information and online status. Users send, accept, decline, and remove friend requests and see their friends list. A user is online while the app holds a live SSE connection for them; a heartbeat every 25 seconds detects closed tabs. |
| Advanced permissions system (User Management) | Major | 2 | Staff roles, role-based access control, manager account administration, and role-specific views and actions. |
| ORM (Web) | Minor | 1 | Spring Data JPA and JPA repositories/entities are used to access the PostgreSQL database. |
| Custom-made design system with reusable components (Web) | Minor | 1 | A custom UI design system with at least 10 reusable components. |
| Advanced search (Web) | Minor | 1 | Search with filters, sorting, and pagination. |
| PIN lock system (Module of choice) | Major | 2 | Frontend and backend PIN lock/unlock functionality for staff accounts. This supports account protection in staff workspaces. |
| Multiple-account switching (Module of choice) | Minor | 1 | Staff can switch between multiple accounts in the application. |
| Complete RAG system (Artificial Intelligence) | Major | 2 | A separate Python/FastAPI service uses Gemini and pgvector to retrieve relevant FAQ/menu context and generate answers for user questions. |
| Backend as microservices (DevOps) | Major | 2 | The main Spring Boot backend and the separate Python/FastAPI RAG service are deployed as distinct services and communicate through service APIs. | 
| Real-time features (Web) | Major | 2 | Real-time order management and communication between waiter, cashier, chef, and clients using Server-Sent Events (SSE). Supports live order status updates, synchronized broadcasting across connected clients, and real-time client requests to waiters. |
| Advanced analytics dashboard (Data and Analytics) | Major | 2 | Interactive charts/graphs, real-time data updates, export functionality. |
| Complete notification system (Web) | Minor | 1 | Shared notifications confirm product, inventory, category, supplier, supplement, user, friendship, order, and cashier actions. Kitchen and cashier receive live order events; Kitchen also receives product deletions. Friend request changes privately notify the other user while connected. |
| Additional browser support (Accessibility and Internationalization) | Minor | 1 | Full compatibility with at least two browsers, works on (Safari, Edge, Firefox) in addition to the latest stable Google Chrome. |
| **Total points** |  | **22** |

## Custom module justifications
### Major: PIN lock system
- Why: restaurant staff share devices and need to step away and come back in seconds without retyping a password. 
- Challenges: the lock is enforced on the server for every API call, PIN attempts are limited even though failed requests roll back (noRollbackFor), the PIN is hashed with BCrypt, and the lock state survives refresh and token renewal. Value: an unattended device can’t be misused. 
- Why Major: it spans the authentication filter, the database, the token lifecycle and a dedicated lock screen, and it is the base for account switching.

### Minor: Account switching
- Why: A restaurant has more staff than devices, so the same tablet changes hands all shift. Switching account takes seconds instead of a full logout and login.
- How: Each account has its own refresh cookie, so several staff stay signed in on one browser without mixing sessions. Switching to someone else needs their PIN.
- Why Minor: It builds on the existing login and PIN lock rather than adding a new security mechanism.

## Individual Contributions

| Member | Contribution areas | Related features/modules |
| --- | --- | --- |
| `aessaadi` | Staff authentication and secure login, account administration, onboarding and registration, RBAC, account switching, PIN lock, and Python-based RAG service integration. | Staff accounts, standard user management, advanced permissions, PIN lock, multiple-account switching, RAG, and backend-service integration. |
| `amsaq` | Inventory and ingredient management, stock tracking and movement monitoring, dashboard development, data visualization, and UI/UX design system. | Stock and inventory workspace, analytics dashboard, and reusable interface components. |
| `hdazia` | Table management and validation, payment processing, transaction management, invoice generation, billing, and cashier operations. | Cashier workspace, payment and invoice workflows, table management, and cashier reporting. |
| `monabati` | Kitchen order queue and workflow management, meal-preparation scheduling and progress tracking, order processing, real-time status updates, and kitchen staff UI. | Kitchen workspace and live order-status workflow. |
| `zalaksya` | Menu browsing and navigation, shopping cart, order placement and processing, order-status tracking and UI, and AI-powered menu assistant integration. | Customer menu and ordering workflow, order tracking, and RAG assistant frontend integration. |
