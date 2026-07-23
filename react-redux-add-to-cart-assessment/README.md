# Stockly — React Redux Add-to-Cart Assessment

A complete Module 13 assessment solution built with React, Redux Toolkit, a
JSON Server REST API, Context API, and RTK Query.

The brief mixes customer-complaint fields (`Name`, `Phone`, `Email`, `Address`)
with product fields. This solution follows the module title and the detailed
product form fields: Product Name, Price, Offer Price, Photo, Quantity,
Description, and Added Date.

## Features

- Responsive controlled product form with client-side validation
- Product image upload from a browser `File`/Blob
- Redux Toolkit `createSlice` and `createAsyncThunk`
- REST API integration using GET, POST, PUT, and DELETE
- Optimistic delete: the row disappears immediately and is restored if the API fails
- Product editing with PUT requests
- Instant search by product name
- Stock filters and sorting
- Clear **No records found** state
- Redux Add-to-Cart flow with stock-aware quantity controls and totals
- Context API for theme, drawer, and toast UI state
- RTK Query API health polling, caching, and reconnect support
- Light/dark mode and responsive mobile product cards
- Unit tests for validation and cart reducers

## Run the project

Requirements: Node.js 18 or newer and npm.

```bash
npm install
npm run start
```

`npm run start` runs both services:

- React app: <http://localhost:5173>
- REST API: <http://localhost:3001/products>

You can also use two terminals:

```bash
# Terminal 1
npm run server

# Terminal 2
npm run dev
```

## Build and test

```bash
npm test
npm run build
```

## REST API operations

| Operation | Method | Endpoint |
| --- | --- | --- |
| Fetch all products | GET | `/products` |
| Add product | POST | `/products` |
| Update product | PUT | `/products/:id` |
| Delete product | DELETE | `/products/:id` |

The API URL is configurable. Copy `.env.example` to `.env` if you want to use a
different backend.

## Validation rules

- Product name: required, 2–80 characters
- Price: required and greater than zero
- Offer price: required, non-negative, and not above the regular price
- Quantity: required, whole number, and zero or more
- Description: required, 10–500 characters
- Added date: required, valid, and not in the future
- Photo: optional image, maximum 1.5 MB

The browser supplies the selected photo as a `File`, which is a type of Blob.
Because JSON Server accepts JSON rather than multipart uploads, the app converts
the image to a Base64 data URL before storing it. In a production MERN backend,
send the original Blob with `FormData` and process it with Multer or cloud object
storage.

## State-management design

- `products` slice: API records, fetch state, mutation state, and optimistic deletes
- `cart` slice: cart lines, quantities, stock limits, and totals
- `UIContext`: theme, cart drawer visibility, and toast notifications
- `productsApi`: RTK Query endpoint used by the live API status badge

CRUD intentionally uses `createAsyncThunk` because the assessment explicitly
tests it. RTK Query is also configured and used for automatic cached status
polling, demonstrating how advanced query handling can coexist with slices.

## Project structure

```text
src/
├── app/store.js
├── components/
│   ├── ApiStatusBadge.jsx
│   ├── CartDrawer.jsx
│   ├── ConfirmDialog.jsx
│   ├── DashboardStats.jsx
│   ├── Header.jsx
│   ├── ProductForm.jsx
│   ├── ProductTable.jsx
│   ├── ProductThumbnail.jsx
│   └── Toast.jsx
├── context/UIContext.jsx
├── features/
│   ├── cart/cartSlice.js
│   └── products/productSlice.js
├── services/
│   ├── productApi.js
│   └── productsApi.js
├── utils/validation.js
├── App.jsx
├── main.jsx
└── styles.css
```

See `ASSESSMENT_ANSWERS.md` for the reflective answers and evaluator notes.
