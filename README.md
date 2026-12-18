# NovaStore - Product Management System

> **School Field Training project** - Grade 3, Semester 1 (Programming specialization).
> Unit 17 - Product management single page application, built with React and Vite.

A single page application built with React and Vite for the Unit 17 training project. It combines a live product catalog, a product creation form, a shared shopping cart and client side routing.

## Features

- Products loaded from the FakeStore API with axios inside a useEffect, including loading skeletons and an error state.
- ProductCard receives product data through props and calculates the discount percentage from the original price.
- ProductList renders the collection with map and a stable key for every card.
- AddProductForm keeps a single object in state, handles every field by its name attribute, validates the input on submit and redirects with useNavigate.
- QuantityTracker keeps cart quantities between 1 and 99.
- ThemeToggle switches between light and dark mode through props.
- CartContext uses createContext with useReducer and exposes ADD_ITEM, REMOVE_ITEM, SET_QUANTITY and CLEAR_CART through the useCart hook.
- Catalog page with live search, category filters and add to cart feedback.
- Cart page with quantity controls, item removal, cart clearing and a live order summary.
- Routes for the catalog, the add product page and the cart, with a cart counter in the navigation bar.
- Cart contents, created products and the chosen theme persist in localStorage.
- Responsive layout for desktop, tablet and mobile.

## Getting started

    npm install
    npm run dev

Open http://localhost:5173

## Production build

    npm run build
    npm run preview

## Structure

    src
      App.jsx
      main.jsx
      styles.css
      components
        AddProductForm.jsx
        Footer.jsx
        Icons.jsx
        Navbar.jsx
        ProductCard.jsx
        ProductList.jsx
        QuantityTracker.jsx
        ThemeToggle.jsx
      context
        CartContext.jsx
      pages
        AddProductPage.jsx
        Cart.jsx
        Catalog.jsx
        NotFound.jsx
      utils
        format.js

Designed by Mahmoud Negm
