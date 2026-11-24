setup:
	./setup.sh
	@echo "Setup completed! Please run: source ~/.zshrc"

build:
	docker compose build backend

db:
	docker compose up -d db adminer

mail:
	docker compose up -d mailpit

backend:
	make db
	make mail
	backend/mvnw -f backend/ spring-boot:run

clean :
	backend/mvnw -f backend/ spring-boot:run clean compile
mock:
	./seed.shkill 9749

frontend:
	pnpm -C frontend run dev

up:
	docker compose up --build -d

down:
	docker compose down

nukedb:
	docker compose down -v

.PHONY: frontend backend
