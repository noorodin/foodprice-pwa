<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Component conventions

- For interactive Shadcn primitives, use the unified `radix-ui` package. Do not introduce `@base-ui/react` unless the architecture explicitly moves to Base UI.
- `common/components/basic/` contains low-level Shadcn primitives. Keep these components generic and close to the upstream Shadcn API.
- `common/components/element/` contains application-level wrappers built on base components. Name them with the `App` prefix and allow them to add FoodPrice-specific behavior, i18n, validation, or styling.
- Compose application features from the applicable `App*` components. Import directly from `basic/` only for structural primitives that have no `App*` wrapper.
- Name files and directories in `common/components/basic/` with kebab-case. Name files in `common/components/element/` with PascalCase.
- Put user-facing text in `messages/*.json` and access it with `next-intl`; do not hard-code it in components or Storybook stories.

## Module structure

- Keep pages and feature components focused on route-level composition and coordination.
- Keep shared contracts and component props in `types.ts`, static defaults and mappings in `constants.ts`, pure transformations and formatters in `utils.ts`, and reusable stateful behavior in `hooks/`.
- Extract meaningful, self-contained UI units into their own component files. Keep domain-specific units in their owning feature, and move them to `common/` only after they are reusable.
- Keep route-specific modules close to their route under `app/`. Keep feature-specific types, constants, utilities, hooks, and components under `features/<feature>/`. Place cross-feature, domain-agnostic hooks and utilities in `common/hooks/` or `common/utils/`.

## E2E test conventions

- Do not assert hard-coded, pre-existing record IDs, titles, counts, or row order. Create isolated test data or obtain the record from the relevant API response.
- Scope table assertions to the intended column or a stable `data-testid`; do not test against concatenated table text.
- Begin waiting for an API response before the interaction, and match its method, pathname, and distinguishing query parameters or payload.
- Reuse exported feature API contracts from `features/<feature>/types.ts` in E2E tests rather than redefining equivalent local response types.
