.PHONY: help install dev build start db-up db-down db-generate db-migrate db-push db-studio clean lint format

help: ## Show this help message
	@echo 'Usage: make [target]'
	@echo ''
	@echo 'Available targets:'
	@awk 'BEGIN {FS = ":.*?## "} /^[a-zA-Z_-]+:.*?## / {printf "  %-15s %s\n", $$1, $$2}' $(MAKEFILE_LIST)

install: ## Install dependencies
	npm install

dev: ## Start development server
	npm run dev

build: ## Build for production
	npm run build

start: ## Start production server
	npm start

db-up: ## Start PostgreSQL with Docker
	docker-compose up -d
	@echo "Waiting for PostgreSQL to be ready..."
	@sleep 3

db-down: ## Stop PostgreSQL container
	docker-compose down

db-generate: ## Generate migration files
	npm run db:generate

db-migrate: ## Run database migrations
	npm run db:migrate

db-push: ## Push schema directly to database (dev only)
	npm run db:push

db-studio: ## Open Drizzle Studio
	npm run db:studio

clean: ## Clean build artifacts and dependencies
	rm -rf node_modules dist drizzle

lint: ## Run ESLint
	npm run lint

format: ## Format code with Prettier
	npm run format

setup: install db-up db-generate db-migrate ## Complete setup (install, start DB, run migrations)
	@echo "Setup complete! Run 'make dev' to start the server."

