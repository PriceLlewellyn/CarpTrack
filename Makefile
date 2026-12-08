.PHONY: up down run logs generate migrate seed studio

up:
	docker compose up -d --build

down:
	docker compose down

run: up generate migrate seed

logs:
	docker compose logs -f backend

generate:
	docker compose exec backend npm run prisma:generate

migrate:
	docker compose exec backend npm run prisma:migrate

seed:
	docker compose exec backend npx prisma db seed

studio:
	docker compose exec backend npx prisma studio --browser none --hostname 0.0.0.0