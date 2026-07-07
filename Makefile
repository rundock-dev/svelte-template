# Thin wrappers over the pnpm scripts (package.json is the source of truth).
# Make needs no install on macOS/Linux — that's why it's here instead of Taskfile.
# `make <target>`; `make help` lists everything.

.DEFAULT_GOAL := help
.PHONY: help setup dev build preview check typecheck lint format test test-unit e2e e2e-ui clean

help: ## Show this help
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | awk 'BEGIN{FS=":.*?## "}{printf "  \033[36m%-12s\033[0m %s\n", $$1, $$2}'

setup: ## Install deps + Playwright browsers (one-command bootstrap)
	./scripts/setup.sh

dev: ## Start the dev server
	pnpm run dev

build: ## Production build
	pnpm run build

preview: ## Preview the production build
	pnpm run preview

check: ## Full local gate: typecheck + lint + unit tests + build
	pnpm run validate

typecheck: ## svelte-check (types)
	pnpm run typecheck

lint: ## Prettier check + ESLint
	pnpm run lint

format: ## Auto-format with Prettier
	pnpm run format

test: ## Unit + e2e tests
	pnpm run test

test-unit: ## Vitest unit tests
	pnpm run test:unit

e2e: ## Playwright e2e (desktop + mobile)
	pnpm run test:e2e

e2e-ui: ## Playwright interactive UI mode
	pnpm run test:e2e:ui

clean: ## Remove build artefacts + caches
	rm -rf .svelte-kit build dist playwright-report test-results node_modules/.vite
