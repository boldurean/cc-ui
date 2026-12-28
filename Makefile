.DEFAULT_GOAL := help
.PHONY: help setup install start https build preview deploy check fix test typecheck lint format registry clean

help: ## Show these targets
	@grep -E '^[a-z-]+:.*## ' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*## "} {printf "  make %-10s %s\n", $$1, $$2}'

setup: install start ## Install dependencies, then run the docs site

install: ## Install dependencies only (pnpm, honours the 3-day release age)
	pnpm install

start: ## Run the docs site at http://localhost:3000
	pnpm dev

https: ## Run the docs site at https://cc-ui.localhost:3000 from now on, for Safari (needs mkcert)
	mkdir -p .certificates
	mkcert -cert-file .certificates/cert.pem -key-file .certificates/key.pem cc-ui.localhost localhost 127.0.0.1 ::1

build: ## Build the registry into public/r, then the docs site
	pnpm registry:build
	pnpm build

preview: ## Serve the production build
	pnpm preview

deploy: ## Publish to cc-ui.dev by hand, the fallback: merges into main deploy by themselves (needs pnpm cf auth login once)
	pnpm registry:build
	pnpm run deploy

check: ## Types, lint, format and tests, the same as CI
	pnpm check

fix: ## Format every file and fix lint problems
	pnpm format
	pnpm lint:fix

test: ## Run the tests once
	pnpm test

typecheck: ## Check types
	pnpm typecheck

lint: ## Lint
	pnpm lint

format: ## Format every file
	pnpm format

registry: ## Build the shadcn registry into public/r
	pnpm registry:build

clean: ## Remove build output and caches
	rm -rf dist .output .tanstack .source .cloudflare/output node_modules/.vite
