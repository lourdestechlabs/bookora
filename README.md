# Vendra by Lourdes Techlabs

> **Next-Generation Headless & Omnichannel Commerce Platform**  
> Engineered by **Lourdes Techlabs** for high-growth enterprise brands and B2B distributors.

---

## 🌟 Interactive Demo Overview

**Vendra** is a production-grade, headless digital commerce platform engineered and customized by **Lourdes Techlabs**. It combines the extreme performance of Next.js 16 and React 19 Server Components with a robust, enterprise-proven backend architecture.

### Key Capabilities Showcased in this Demo:
- ⚡ **Sub-Second Performance**: Edge-rendered SSR and Cache Components for instant product browsing.
- 🛍️ **Interactive Product Showcase**: High-res smart tech & gear catalog with live category filtering, variant selection, and instant add-to-cart.
- 🏢 **Unified B2B Wholesale Portal**: Dedicated trade portal with tiered wholesale pricing, quick-order by SKU, and wholesale checkout.
- 🌍 **Global Commerce Ready**: Multi-region, multi-currency (USD, EUR, GBP), and multi-language support out of the box.
- 🛒 **Omnichannel Cart & Checkout**: Real-time slide-over cart drawer and streamlined checkout experience.
- 🛠️ **Custom Lourdes Techlabs Integrations**: Architecture engineered for custom ERP (SAP, NetSuite), CRM (Salesforce), Stripe/PayPal, and custom warehouse connections.

---

## 🚀 Quickstart: Running the Demo Storefront

The storefront includes built-in demo data resilience so you can run and evaluate the interactive demo immediately without requiring a local database:

```bash
cd apps/storefront
npm run dev
```

Open **[http://localhost:3001](http://localhost:3001)** in your browser.

---

## 🏗️ Architecture & Full-Stack Services

For full-stack deployment with the Spree API backend:

### Prerequisites
- [Docker](https://docs.docker.com/get-docker/) installed and running

### Start the Backend API
```bash
npx spree dev
```

Wait for the services to initialize:
- **Admin Dashboard:** `http://localhost:3000/admin` (Email: `spree@example.com`, Password: `spree123`)
- **Store API:** `http://localhost:3000/api/v3/store`
- **Storefront:** `http://localhost:3001`

---

## 💼 Custom Enterprise Engineering by Lourdes Techlabs

Looking for a tailored deployment of Vendra or bespoke integrations?
- **Email:** [info@lourdestechlabs.com](mailto:info@lourdestechlabs.com)
- **Services:** Custom Headless Migration, B2B Trade Architecture, Cloud Autoscaling, 24/7 Managed SLAs.

---

## Customizing the Spree API

The `backend/` directory is the Spree API — a full Rails application serving the Store and Admin APIs (plus background jobs and transactional emails) that your storefront and dashboard talk to. By default, the project runs it from a prebuilt Docker image. To switch to building from your local copy:

```bash
npx spree eject
```

This rebuilds the Docker image from `backend/` and restarts services. You can then:

- **Customize the API** by editing the files in `backend/`
- **Add gems** to `backend/Gemfile`
- **Add new resources** with `spree generate model <name> <attributes>`

## Spree CLI

This project uses [`@spree/cli`](https://spreecommerce.org/docs/developer/cli/quickstart) to manage the Spree API.

### Services

| Command | Description |
|---------|-------------|
| `spree dev` | Run the app in the foreground — streams logs, Ctrl+C stops it. First run completes setup automatically |
| `spree stop` | Stop the API services |
| `spree update` | Pull latest Spree image and restart (runs migrations automatically) |
| `spree eject` | Switch from prebuilt image to building from `backend/` |
| `spree build --production` | Build the production image — includes `apps/dashboard` when present |
| `spree logs` | View web server logs |
| `spree logs worker` | View background jobs logs |
| `spree console` | Open Rails console |

### Data

| Command | Description |
|---------|-------------|
| `spree migrate` | Install pending Spree migrations from gems, then run them or just run your own migrations |
| `spree seed` | Seed the database |
| `spree sample-data` | Load sample products, categories, images |

### Users & API Keys

| Command | Description |
|---------|-------------|
| `spree user create` | Create an admin user |
| `spree api-key create` | Create a publishable or secret API key |
| `spree api-key list` | List all API keys |
| `spree api-key revoke <id>` | Revoke an API key (ID from `api-key list`) |

### Generators

| Command | Description |
|---------|-------------|
| `spree generate model Brand name:string slug:string:uniq` | Generate a new database model |
| `spree generate api_resource Brand name:string slug:string:uniq` | Generate a new Spree API resource |
| `spree generate subscriber OmsOrderSync order.completed` | Generate a new event subscriber |
| `spree generate migration AddPositionToSpreeBrands position:integer` | Generate a new database migration |

### Admin API

Project setup mints a read-only secret key into `.spree/credentials.json` (gitignored), so the Admin API client works out of the box. If you skipped the setup step, `spree api` mints the key on first use instead:

```bash
npx spree api get products
npx spree api get "orders?q[state_eq]=complete"
npx spree api endpoints          # list endpoints + required scopes
npx spree api status             # show resolved credentials + server reachability
```

The pre-configured key is read-only. To write, create a scoped secret key and pass it via `SPREE_API_KEY`:

```bash
npx spree api-key create --scopes write_products
SPREE_API_KEY=sk_... npx spree api post products --data '{"name":"New product","prices":[{"currency":"USD","amount":"29.99"}]}'
```

| Command | Description |
|---------|-------------|
| `spree api get/post/patch/delete <path>` | Call the Admin API directly |
| `spree api endpoints` | List Admin API endpoints with required scopes |
| `spree auth login --profile <name>` | Save named credentials for a remote store |

> **Running `spree` directly.** The commands above use `npx` because `@spree/cli` is a local project dependency. You can also run any of the package scripts (e.g. `npm run api -- get products`), or install the CLI globally for a bare `spree` command:
>
> ```bash
> npm install -g @spree/cli
> spree api get products
> ```

## Learn More

- [Spree Documentation](https://spreecommerce.org/docs)
- [Spree Discord](https://discord.spreecommerce.org)
- [Store API Reference](https://spreecommerce.org/docs/api-reference/store-api/introduction)
- [Admin API Reference](https://spreecommerce.org/docs/api-reference/admin-api/introduction)
- [CLI Reference](https://spreecommerce.org/docs/developer/cli/quickstart)
- [Spree GitHub](https://github.com/spree/spree)
