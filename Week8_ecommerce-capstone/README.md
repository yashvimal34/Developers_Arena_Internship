# Complete E-commerce Frontend Application

A responsive React e-commerce frontend capstone project. It uses FakeStoreAPI for product data and React Context API for cart and simulated authentication state.

## Required project structure

```text
 e-commerce-frontend/
 ├── public/
 │   ├── index.html
 │   └── _redirects
 ├── src/
 │   ├── App.js
 │   ├── components/
 │   │   ├── Navbar/Navbar.js
 │   │   ├── ProductList/ProductList.js
 │   │   ├── ProductCard/ProductCard.js
 │   │   ├── Cart/Cart.js
 │   │   └── Checkout/Checkout.js
 │   ├── pages/
 │   │   ├── Home.js
 │   │   ├── ProductDetail.js
 │   │   ├── CartPage.js
 │   │   └── CheckoutPage.js
 │   ├── contexts/
 │   │   ├── CartContext.js
 │   │   └── AuthContext.js
 │   ├── hooks/useProducts.js
 │   ├── services/api.js
 │   └── styles/global.css
 ├── package.json
 └── README.md
```

`src/index.js` is also included as the React application entry point required by Create React App.

## Requirements implemented

- Responsive React application with React Router routes for the home/catalog, product details, cart, checkout and login/register pages.
- Shared cart and authentication state using the React Context API.
- Product listing and individual product data from FakeStoreAPI.
- Product search, category filtering and price/rating sorting.
- Add products to cart, update quantities, remove items and calculate totals.
- Cart persistence in browser Local Storage.
- Simulated registration, login, logout and session persistence in Local Storage.
- Checkout route protected by authentication.
- Checkout form validation and order summary.
- Demo order confirmation saved in Local Storage. No real payment is processed.
- Lazy-loaded page components using `React.lazy` and `Suspense` for code splitting.
- Product images use lazy loading; loading placeholders and API error states are included.
- Responsive CSS for desktop, tablet and mobile layouts.

## Run locally

1. Install Node.js (LTS version recommended).
2. Open this project folder in a terminal.
3. Install packages:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open `http://localhost:3000` in your browser.

To create a production build:

```bash
npm run build
```

## API

The application uses the public FakeStoreAPI:

- `GET https://fakestoreapi.com/products`
- `GET https://fakestoreapi.com/products/{id}`

No API key is required for this demo API. An internet connection is required to load product data and remote product images.

## Demo authentication and checkout notes

Registration and login are simulated entirely in the browser. The demo stores registered account details and the current session in Local Storage. This is not production-grade authentication: passwords are not encrypted and must not be used for real accounts. A production application should use a secure backend, password hashing, HTTPS and server-managed sessions or tokens.

Checkout validates delivery fields and stores a demo order in Local Storage. It does not collect payment information, contact a payment provider or create a real shipment.

## Deployment

### Netlify

1. Push the project to a GitHub repository.
2. In Netlify, choose **Add new site → Import an existing project** and connect the repository.
3. Set **Build command** to `npm run build`.
4. Set **Publish directory** to `build`.
5. Deploy. The `public/_redirects` file contains the single-page-app fallback so React Router routes work on refresh.

### Vercel

1. Push the project to GitHub and import the repository in Vercel.
2. Select the Create React App framework preset, or set build command to `npm run build` and output directory to `build`.
3. Deploy. Add a rewrite from all paths to `/index.html` in the Vercel project configuration if the dashboard does not automatically configure SPA rewrites.

## Local Storage keys

- `forma_cart`: current cart items and quantities.
- `forma_users`: demo accounts registered in this browser.
- `forma_user`: current signed-in demo user.
- `forma_orders`: demo orders placed through checkout.
