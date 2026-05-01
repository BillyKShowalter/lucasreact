name: TradeOS Agents CI

on:
  push:
    branches: ["main"]
  pull_request:
    branches: ["main"]

jobs:
  build-agent:
    name: Build Agent (Prevent Broken Deploys)
    runs-on: ubuntu-latest

    steps:
      - name: Checkout repo
        uses: actions/checkout@v4

      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: 20

      - name: Install dependencies
        run: npm install

      - name: Run lint
        run: npm run lint

      - name: Run build
        run: npm run build

  security-agent:
    name: Security / ENV Agent
    runs-on: ubuntu-latest

    steps:
      - name: Checkout repo
        uses: actions/checkout@v4

      - name: Scan for .env files
        run: |
          if git ls-files | grep -E '\.env'; then
            echo "❌ .env files detected in repo"
            exit 1
          else
            echo "✅ No .env files committed"
          fi

      - name: Scan for secrets
        run: |
          if grep -R "API_KEY\|SECRET\|TOKEN" .; then
            echo "⚠️ Potential secrets found"
          else
            echo "✅ No obvious secrets detected"
          fi

  leads-agent:
    name: Leads Agent (Protect Revenue)
    runs-on: ubuntu-latest

    steps:
      - name: Checkout repo
        uses: actions/checkout@v4

      - name: Validate contact API exists
        run: |
          if [ ! -f "app/api/contact/route.ts" ]; then
            echo "❌ Contact API route missing"
            exit 1
          else
            echo "✅ Contact API route found"
          fi

  seo-agent:
    name: SEO Agent
    runs-on: ubuntu-latest

    steps:
      - name: Checkout repo
        uses: actions/checkout@v4

      - name: Check SEO file exists
        run: |
          if [ ! -f "lib/seo.ts" ]; then
            echo "❌ SEO config missing"
            exit 1
          else
            echo "✅ SEO config found"
          fi

      - name: Check layout has JSON-LD
        run: |
          if grep -q "application/ld+json" app/layout.tsx; then
            echo "✅ JSON-LD present"
          else
            echo "⚠️ JSON-LD missing"
          fi
