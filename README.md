*This project has been created as part of the 42 curriculum by aessaadi, amsaq, monabati, hdazia, zalaksya*

# Ordex

## Description

**Ordex** is a restaurant ordering and operations application. Diners can browse a menu and submit dine-in or takeaway orders without creating an account. Restaurant staff sign in to role-specific workspaces to prepare orders, manage tables and payments, and maintain products and stock.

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

On a fresh database, use **Request an account** to create the first manager. Open the setup email in Mailpit and complete password and PIN setup. Later signup requests need manager approval. Set `INITIAL_TABLE_COUNT` to a value from `1` to `1000` to create restaurant tables on startup when the table list is empty; its default is `0`.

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

- `ft_transcendence_en.subject.pdf` — assignment subject supplied with this project.
- [React documentation](https://react.dev/)
- [TypeScript documentation](https://www.typescriptlang.org/docs/)
- [Vite documentation](https://vite.dev/guide/)
- [Spring Boot documentation](https://docs.spring.io/spring-boot/index.html)
- [PostgreSQL documentation](https://www.postgresql.org/docs/)
- [Docker Compose documentation](https://docs.docker.com/compose/)
- [FastAPI documentation](https://fastapi.tiangolo.com/)
- [pgvector project documentation](https://github.com/pgvector/pgvector)
- [Gemini API documentation](https://ai.google.dev/gemini-api/docs)

## Project Management

### Team Information

| Login | Assigned role | Responsibilities |
| --- | --- | --- |
| `eyubx` | Tech Lead | Staff Authentication and Secure Login Management, User Account Administration, Role-Based Access Control (RBAC), Employee Onboarding and Registration Workflow, and Python-Based Retrieval-Augmented Generation (RAG) Service Integration |
| `amsaq` | Project Manager | Inventory and Ingredient Management System, Stock Tracking and Movement Monitoring, Dashboard Development, Data Visualization, and User Interface (UI) & User Experience (UX) Design System |
| `hdazia` | Project Owner | Table Management and Validation System, Payment Processing and Transaction Management, Invoice Generation and Billing Workflow, and Comprehensive Cashier Operations Management |
| `monabati` | Developer | Kitchen Order Queue and Workflow Management, Meal Preparation Scheduling and Progress Tracking, Order Processing, Real-Time Order Status Updates and Monitoring, User Interface (UI) Design for Kitchen Staff|
| `zalaksya` | Developer | Interactive Menu Browsing and Navigation, Shopping Cart Management, Order Placement and Processing Workflow, Real-Time Order Status Tracking and UI Design, and AI-Powered Menu Assistant Integration |


### Work organization
The team follows a collaborative and distributed development approach in which each member is responsible for developing both the frontend and backend of their assigned module. Each team member independently handles the user interface (UI/UX), frontend implementation, backend logic, database integration, and API development to ensure that their module functions as a complete and independent component. This approach promotes individual responsibility, parallel development, efficient task distribution, and better coordination between team members while ensuring that all modules are properly integrated into one unified system.

### Tools and communication

| Area | Information |
| --- | --- |
| Version control and code review | Git and GitHub branches/pull requests |
| Separate planning board or issue tracker | Notion |
| Meeting cadence | Every Week|
| Communication channel | Discord, WhatsApp |

## Technical Stack

| Area | Technologies in the repository | Reason for the choice |
| --- | --- | --- |
| Frontend | React 19, TypeScript, Vite, Tailwind CSS, React Router, TanStack Query, Zustand |React 19 for building interactive and reusable interfaces, TypeScript for type safety and code reliability, Vite for fast development and optimized builds, Tailwind CSS for responsive and consistent styling, React Router for application navigation, TanStack Query for efficient server-state management and API data fetching, and Zustand for lightweight global state management. |
| Main backend | Java 21, Spring Boot 4, Spring Data JPA, Spring Security |Java 21 for robust, secure, and maintainable backend development, Spring Boot 4 for rapid application development and REST API creation, Spring Data JPA for simplified database access and entity management, and Spring Security for authentication, authorization, and role-based access control. |
| Main database | PostgreSQL 17 |PostgreSQL 17 for reliable data storage, advanced relational database management, strong data integrity, efficient query performance, transaction support, and secure handling of application data. |
| RAG service | Python, FastAPI, Google Gemini API |Python for AI development and data processing, FastAPI for building fast and scalable REST APIs, and Google Gemini API for integrating AI-powered features such as intelligent menu assistance, natural language understanding, and Retrieval-Augmented Generation (RAG). |
| RAG vector store | PostgreSQL 17 with pgvector |PostgreSQL 17 with pgvector for reliable relational data storage, efficient database management, vector embedding storage, and similarity search to support AI-powered semantic search and Retrieval-Augmented Generation (RAG). |
| Web proxy and TLS | Nginx |Nginx for reverse proxy management, secure HTTPS traffic handling, and efficient delivery of frontend assets and backend API requests. |
| Local email testing | Mailpit |Mailpit for capturing, testing, and inspecting outgoing application emails locally during development without sending real emails to users. |
| Container orchestration | Docker Compose |Docker Compose for defining, running, and managing multiple application services and dependencies in a consistent, isolated, and reproducible development environment. |

The frontend is a client-side single-page application using React Router. The application API is a Spring Boot service. The Python RAG service is separate from the main backend and uses its own PostgreSQL database with vector storage.


## Database Schema

The main application database is PostgreSQL. JPA entities are in `backend/src/main/java/com/ordex/backend/common/entity`; Hibernate is configured with `ddl-auto: update`. There are no checked-in SQL migration files, so the database schema is managed from these entity definitions at startup. The field types below are the Java entity types; PostgreSQL column details are generated by Hibernate.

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

| Feature | Owner recorded in repository | Current functionality |
| --- | --- | --- |
| Menu and ordering | `zalaksya` | Browse menu categories/products, choose supplements, create table sessions, place orders, view order status, and use the menu assistant |
| Kitchen (`chef`) | `monabati` | View new, accepted, and finished orders; accept, finish, fail, burn-item, or cancel order actions |
| Cashier | `hdazia` | View tables, bills, and orders; record payment, mark served, inspect shift/recent-order reports, export CSV, and print bills |
| Stock and inventory | `amsaq` | Manage ingredients, products, categories, suppliers and supplements; inspect stock movements, inventory statistics and expiring ingredients, Show inventory and restaurant operational statistics in the staff interface |
| Staff accounts | `aessaadi` | Signup, login, onboarding, account switching, PIN lock/unlock, profiles, friends, role-based access, and manager account administration |
| Menu assistant / RAG | `aessaadi` (RAG), `zalaksya` (menu integration) | Retrieve from restaurant FAQ and menu catalog using Gemini embeddings/generation and pgvector; stream answers to the frontend |
| Live order updates | Feature owners above | Send updates to connected frontend clients using server-sent events (SSE) |

## Modules

| Module | Description | Points |
| --- | --- | --- |
| Web Frameworks | React & Spring boot | 2 |
| Real-time feature | Order interaction between chef, cashier | 2 |
| Advanced permissions system | View, Edit, delete users, Roles management, Different views and actions based on role. | 2 |
| ORM | JpaRepository etc… | 1 |
| Reusable components | Custom-made design with 10 reusable components. | 1 | 
| Advanced Search | Search with Filters, Sorting and pagination. | 1 |
| Additional browser support | worked on google chrome and brave | 1 |
| Advanced analytics dashboard | dazia + msaq | 2 |
| Module of choice Major | Lock screen with PIN lock frontend and backend should be counted as Major | 2 | 
| Module of choice Minor | multiple account system with switching functionality | 1 |
| Notification | notification for  | 1 |
| RAG | large dataset, user ask, proper context retrieval | 2 |
| Back-end as micro-services | Main back-end + RAG  | 2 |

## Individual Contributions

| Member | Documented contribution area |
| --- | --- |
| `zalaksya` | Menu browsing, order/cart flow, order status, and AI chat integration |
| `amsaq` | Stock and inventory management |
| `hdazia` | Cashier tables, payments, bills/invoices, and related operations |
| `monabati` | Kitchen order queues and order actions |
| `aessaadi` | Staff accounts, roles, onboarding, and Python RAG service |
