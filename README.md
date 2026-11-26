# ft_transcendence 🍽️

A tablet-based, no-login restaurant ordering platform.
**Stack:** React (Vite + TypeScript) · Spring Boot · PostgreSQL · Docker · Python RAG service

---

To Generate jwt secret key:

`openssl rand -base64 32`

## 1. Team & Ownership

| Feature      | Owner          | Description                                                         |
|--------------|----------------|---------------------------------------------------------------------|
| `menu`       | `zakariahb`    | Client browsing, cart, order submission/status, AI chat             |
| `stock`      | `Aminemsaq`    | Stock/inventory management                                          |
| `cashier`    | `HamzaDazIA`   | Table validation, payment/invoice, feedback, contact-staff requests |
| `chef`       | `MrAmine999`   | Order queue by status, meal detail view                             |
| `accounts`, `rag` | `eyubx`        | Login, staff accounts, roles/permissions, onboarding, Python RAG service (separate repo/service)              |

> Each person **owns their feature end-to-end**: backend package, frontend feature folder, and related DB schema/tables.

---

## 2. Branching Model

`main` is **locked** — no direct pushes, no direct merges without review.

Branches are **feature-based and task-based**, not per-person. The branch name tells you *what* it does — you can see the whole team's activity in the branch list without asking anyone.

```
main                        (protected, always deployable)
 ├── menu-add-cart
 ├── menu-chat-widget
 ├── stock-crud
 ├── stock-low-stock-alert
 ├── cashier-payment-flow
 ├── cashier-invoice-pdf
 ├── chef-order-queue
 ├── accounts-login
 ├── accounts-roles
 └── rag-ingest-pipeline
```

### Naming convention

```
<feature>-<short-task-description>
```

- `feature` = one of: `menu`, `stock`, `cashier`, `chef`, `accounts`, `rag`
- `short-task-description` = lowercase, hyphen-separated, 2-4 words

Examples: `menu-product-details`, `accounts-password-reset`, `chef-status-updates`, `rag-embedding-service`.


### Full workflow, step by step

#### 1. Start a new task

Always branch from an up-to-date `main`.

```bash
git checkout main
git pull origin main
git checkout -b menu-add-cart
```

#### 2. Work and commit

Commit often, in small logical chunks — not one giant commit at the end.

```bash
git add .
git commit -m "menu: add cart state and add-to-cart button"
```

#### 3. First push

```bash
git push -u origin menu-add-cart
```

`-u` links your local branch to the remote one, so every push/pull after this just needs `git push` / `git pull`.

#### 4. Keep your branch up to date with `main` (do this daily, and always before opening a PR)

```bash
git fetch origin
git rebase origin/main
```

- If there are conflicts, git will pause and tell you which files. Open them, resolve the conflict markers (`<<<<<<<`, `=======`, `>>>>>>>`), then:
  ```bash
  git add <fixed-file>
  git rebase --continue
  ```
- Repeat until the rebase finishes (`git rebase --continue` may stop multiple times, once per conflicting commit).
- To bail out entirely and go back to how things were: `git rebase --abort`.

#### 5. Push again after rebasing

Rebase rewrites your commits (new hashes), so the remote branch and your local branch now disagree — a normal push will be **rejected**. This is expected, not an error:

```bash
git push --force-with-lease origin menu-add-cart
```

- Use `--force-with-lease`, never plain `--force`. It refuses to push if someone else changed the remote branch since you last fetched, protecting against accidentally wiping a teammate's work.
- This is only safe on **your own feature branch**. Never force-push `main` or a branch others are actively committing to.

#### 6. Open the Pull Request

- Target: `main`
- Title: same as branch name or a short human summary
- Description: what changed, how to test it
- Make sure the build passes and it's demoable before opening it (per rule 4 above)

#### 7. Review

- Wait for at least 1 approval (rule 5).
- If the reviewer asks for changes: commit the fix, push (`git push`, no force needed unless you rebased again), the PR updates automatically.

#### 8. Merge

- Squash-merge from the GitHub UI (rule 6). This collapses all your small commits into one clean commit on `main`.
- Use the PR title/description as the squash commit message — edit it to be clear if needed.

#### 9. Clean up

```bash
git checkout main
git pull origin main
git branch -d menu-add-cart          # delete local branch
git push origin --delete menu-add-cart  # delete remote branch (skip if GitHub auto-deletes on merge)
```

Turn on **"Automatically delete head branches"** in GitHub repo settings → Pull Requests, so step 9's remote delete happens for everyone automatically.

#### 10. Start the next task

Back to step 1, always from a freshly pulled `main`.

---

### Quick troubleshooting

**`! [rejected] ... non-fast-forward` after a rebase**
→ Expected. Force-push your own branch: `git push --force-with-lease origin <branch>`.

**Rebase conflict and you're not sure what to do**
→ `git status` shows conflicting files. Fix them, `git add`, `git rebase --continue`. Or `git rebase --abort` to cancel and try again later.

**Accidentally committed to `main` locally**
→
```bash
git branch menu-fix-name   # save your work on a new branch
git reset --hard origin/main  # reset main back to remote
git checkout menu-fix-name
```
---
## 3. Backend Structure (Spring Boot)

**Package-per-feature**, with simple, familiar layer names inside each one. Package root: `com.ordex.backend`.

```
src/main/java/com/ordex/backend/
├── menu/
│   ├── service/          # MenuService (business logic)
│   └── api/              # MenuController, request/response DTOs
│
├── stock/
│   ├── service/
│   └── api/
│
├── cashier/
│   ├── service/
│   └── api/
│
├── chef/
│   ├── service/
│   └── api/
│
├── accounts/
│   ├── service/
│   └── api/
│
└── common/                # shared config, security, exceptions, base classes
    ├── entity/
    ├── repository/ 
    ├── config/
    ├── security/
    └── exception/
```

**Rules of thumb:**
- Full class example: `com.ordex.backend.menu.entity.Menu`, `com.ordex.backend.menu.repository.MenuRepository`, `com.ordex.backend.menu.service.MenuService`, `com.ordex.backend.menu.api.MenuController`.
- A class only imports from its own feature package or from `common`. Never import another feature's `entity`/`repository` directly — go through its `api` (controller) layer, or a shared class in `common` if two features genuinely need the same data (e.g. `Table`).
- Keep it simple: `api` = controllers + DTOs, `service` = business logic, `repository` = JPA interfaces (`extends JpaRepository<...>`), `entity` = `@Entity` classes. No extra sub-layers needed.
- Shared entities used by more than one feature (e.g. `Table`) live in `common/entity` — discuss ownership before adding here.

---

## 4. Frontend Structure (React + Vite + TypeScript)

Mirrors the backend: **feature folders**, not type folders (no global `components/`, `hooks/`, etc. holding everything).

```
src/
├── features/
│   ├── menu/
│   │   ├── components/     # ProductList, ProductDetails, Cart, ChatWidget...
│   │   ├── hooks/          # useCart, useOrderStatus...
│   │   ├── api/            # menu.api.ts (calls to /api/menu/**)
│   │   ├── state/          # cart store, order state
│   │   └── routes.tsx      # feature's own <Route> definitions
│   │
│   ├── cashier/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── api/
│   │   ├── state/
│   │   └── routes.tsx
│   │
│   ├── chef/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── api/
│   │   ├── state/
│   │   └── routes.tsx
│   │
│   ├── stock/
│   │   └── ...same shape
│   │
│   └── accounts/
│       └── ...same shape
│
├── shared/
│   ├── components/         # Button, Modal, Layout, TabletShell...
│   ├── hooks/               # useWebSocket, useApi...
│   ├── api/                 # axios instance, base config
│   └── types/                # shared TS types/interfaces
│
├── router/
│   └── index.tsx            # imports each feature's routes.tsx and composes them
│
└── main.tsx
```

**Rules of thumb:**
- Each feature exports its own `routes.tsx`; the root router just composes them — no one edits a giant shared routes file.
- Cross-feature UI reuse goes through `shared/components`, not by importing another feature's internal component directly.
- API calls for a feature live in that feature's `api/` folder and hit its matching backend package (`features/menu/api` ↔ `com.ordex.backend.menu.api`).

---

## 5. Database

Single PostgreSQL instance, **schema-per-feature** where practical:

- `menu` schema → `Menus`, `Menu_Items`, `Products`
- `stock` schema → `Product_Items`
- `cashier` schema → `Orders`, `Order_Lines`, payments/invoices
- `accounts` schema → `Users`, roles, permissions
- `common`/`public` → `Tables`, shared reference data

Coordinate any shared table changes (`Tables`, `Orders` if cross-owned) with the affected feature owners before migrating.

---

## 6. Local Development (FROM ROOT FOLDER)

```bash
# to run Backend locally with dockedized db
make backend # make db && backend/mvnw -f backend/ spring-boot:run

# to run Frontend locally
make frontend # pnpm -C frontend run dev

# Database (Dockerized)
make db
```

On a fresh database, use **Request an account** on the login page to create the
first manager. Open the setup email in Mailpit at http://localhost:8025 to set
the manager password and PIN. Later signups need manager approval.

Set `INITIAL_TABLE_COUNT` in `.env` before startup to create that many restaurant
tables if the table list is empty. The default is zero and the maximum is 1000.

---

## 7. Definition of Done (per feature branch)

<!-- - [ ] Builds and runs via `docker compose up`. -->
- [ ] No code added outside your feature package/folder without team agreement.
- [ ] Basic tests for services/controllers in your package.
- [ ] PR opened against `main` with a short description + screenshot/gif if UI.
- [ ] Reviewed and approved by at least one teammate.
