-include .env
export

.PHONY: up down run logs generate migrate seed studio

up:
	docker compose up -d --build --wait

down:
	docker compose down

run: up migrate

logs:
	docker compose logs -f carptrack-backend

generate:
	docker compose exec carptrack-backend npx prisma generate --config prisma7.config.ts

migrate:
	docker compose exec carptrack-backend npx prisma migrate dev --config prisma7.config.ts

seed:
	docker compose exec carptrack-backend npx prisma db seed --config prisma7.config.ts

studio:
	cd apps/backend && DATABASE_URL="postgresql://$(DATABASE_USERNAME):$(DATABASE_PASSWORD)@localhost:5432/$(DATABASE_DB)" npx prisma studio --config prisma7.config.ts