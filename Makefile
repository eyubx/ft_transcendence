all: up

up:
	docker compose up --build -d

down:
	docker compose down

fclean:
	docker compose down -v

re: fclean up

.PHONY: all up down fclean re
