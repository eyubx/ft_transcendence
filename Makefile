setup:
	./setup.sh
	source ~/.zshrc

db:
	docker compose up -d db

nukedb:
	docker compose down -v