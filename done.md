[ Entities & Repos ]  ──►  1. DTOs (Requests/Responses)  ──►  2. Services (Business Logic)  ──►  3. Controllers (REST APIs)


1. Create DTOs (Data Transfer Objects)Never expose @Entity objects directly through REST endpoints to prevent cyclic JSON serialization and internal schema leakage. Create request/response records or classes for key domains.Key DTOs NeededAuth / User: LoginRequest, AuthResponse, UserCreateRequest, UserResponseSession / Table: OpenSessionRequest, SessionResponseOrder Processing: CreateOrderRequest, OrderItemRequest, OrderResponseCatalog: ProductResponse, CategoryResponse2. Implement Business ServicesCreate @Service classes containing business rules, transactional logic, and validation.Priority Services to ImplementA. UserService & Password EncryptionHandles user management, BCrypt hashing, and PIN/password verification.B. SessionServiceManages opening and closing table sessions:Check if table is free (status == true).Ensure no active session exists (endedAt == null).Mark table as occupied on session open.C. OrderServiceHandles order placement and total price calculation:Verify active table/session.Calculate total cost (product.price * quantity + supplements).Set order status (pending, in_preparation).Save Order, OrderItem, and OrderItemSupplement in a single @Transactional method.3. Build Core REST ControllersExpose clean, RESTful HTTP endpoints for your frontend or API clients:ControllerEssential EndpointsAuthControllerPOST /api/v1/auth/login, POST /api/v1/auth/pin-loginSessionControllerPOST /api/v1/sessions/open, PUT /api/v1/sessions/{id}/closeOrderControllerPOST /api/v1/orders, GET /api/v1/orders/session/{sessionId}, PATCH /api/v1/orders/{id}/statusProductControllerGET /api/v1/products, GET /api/v1/categories


 className="
            flex
            w-full
            shrink-0
            flex-wrap
            items-center
            gap-2

            lg:w-auto
            lg:justify-end
          "
