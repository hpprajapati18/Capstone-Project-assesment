# Module 13 — Reflective Thinking Answers

## 1. How would Redux or Context API improve state management in this app?

Redux improves the app by keeping shared business state in one predictable
store. The product table, form, dashboard statistics, and cart can all use the
same current data without passing props through many component levels.
`createSlice` keeps action names and reducer logic together, while
`createAsyncThunk` gives each API request clear pending, fulfilled, and rejected
states. Redux DevTools also makes state changes easy to inspect.

Context API is better for smaller, low-frequency UI state. This project uses it
for the light/dark theme, cart drawer visibility, and toast notifications.
Keeping these UI details in Context prevents the Redux business store from
becoming unnecessarily crowded.

The practical rule is:

- Use Redux for complex shared data and business workflows.
- Use Context for simple app-wide UI preferences.
- Keep one-component state, such as form input values, local to that component.

## 2. Could RTK Query make API integration more efficient?

Yes. RTK Query automatically handles request status, response caching, duplicate
request prevention, refetching, polling, and cache invalidation. With endpoints
declared in one API service, the UI can use generated hooks instead of writing a
separate async thunk for every request.

This assessment keeps CRUD in `createAsyncThunk` because that is an explicit
grading requirement. It still uses RTK Query for the API health badge, where
automatic polling, reconnect refetching, and caching are useful. A production
version could move all product CRUD to RTK Query mutations and invalidate the
`Products` tag after add, edit, or delete.

## 3. What authentication method would secure CRUD operations?

I would use short-lived JWT access tokens with rotating refresh tokens:

1. The user signs in with email and password.
2. The server verifies the password with bcrypt.
3. The server returns a short-lived access token and stores the refresh token
   in a `Secure`, `HttpOnly`, `SameSite` cookie.
4. The React app sends the access token in the `Authorization: Bearer <token>`
   header.
5. Express authentication middleware verifies the token before every protected
   POST, PUT, and DELETE route.
6. Role-based authorization permits product changes only for `admin` or
   `inventory-manager` roles.

The backend must also validate and sanitize every request, apply rate limits,
use HTTPS, restrict CORS, and protect cookie-based endpoints against CSRF.
Frontend route guards improve the experience, but real security must be
enforced on the server.

## Requirement-to-code mapping

| Assessment requirement | Implementation |
| --- | --- |
| Controlled form | `components/ProductForm.jsx` |
| JavaScript validation | `utils/validation.js` |
| `createSlice` | Product and cart slices |
| `createAsyncThunk` | GET, POST, PUT, DELETE product thunks |
| `useDispatch`, `useSelector` | Form, table, cart, header, and app |
| Search and filters | `components/ProductTable.jsx` |
| Instant Redux UI updates | Fulfilled reducers and optimistic delete |
| Context API | `context/UIContext.jsx` |
| RTK Query | `services/productsApi.js` and `ApiStatusBadge.jsx` |
| Add to Cart | `features/cart/cartSlice.js` and `CartDrawer.jsx` |

## Suggested demonstration

1. Start the app with `npm run start`.
2. Search for “watch” and test the stock filters.
3. Add a valid product and show the POST record in `db.json`.
4. Edit that product and show the PUT update.
5. Add products to the cart and change quantities.
6. Delete a product, confirm the dialog, and show the immediate Redux update.
7. Turn off the API to show the failure state and optimistic rollback.
8. Toggle dark mode to demonstrate Context API state.
