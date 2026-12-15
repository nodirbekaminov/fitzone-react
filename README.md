# FitZone frontend

React and TypeScript storefront for FitZone products, accounts, orders, and gym memberships.

## Local setup

1. Install dependencies with Yarn Classic using `yarn install --frozen-lockfile`. This repository tracks `yarn.lock`.
2. Copy `.env.example` to `.env`. Set `REACT_APP_API_URL` to the running FitZone backend (default `http://localhost:7007`).
3. Start the backend with its MongoDB connection configured, then run `npm start` here. Restart the frontend after changing `.env`.

Frontend and backend must both run for account, product, order, and membership features. Product and member images are served by the backend from its `uploads` directory. They are not bundled into this frontend repository.

Routes include `/products`, `/products/:productId`, `/orders`, `/member-page`, `/about`, `/contact`, and `/help`. `/login` and `/signup` open account dialogs. `/orders?tab=membership` displays the current account's plan.

Membership checkout uses a test payment. Clicking the test payment button activates the selected plan for the signed-in account; no money is charged and no card information is collected. Contact details and the example gym location are marked as demo content.

## Validation

- `CI=true npm test -- --watchAll=false --runInBand` runs the complete test suite.
- `npx tsc --noEmit` checks TypeScript.
- `npm run build` creates the production bundle in `build`.

Production hosting must route SPA paths back to `index.html` and use the intended backend API URL at build time.

## Publishing Rules

- Layout Components

```
Container 1300px
Stack
Box
```

- Type of Components

```
- Screen Components: HomePage & ProductsPage
- Sectional Components: Statistics & PopularProducts
- Common (Reusable) Component: Header & Footer
```

## Available Scripts

In the project directory, you can run:

### `yarn run start`

Runs the app in the development mode.

### `yarn run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.
