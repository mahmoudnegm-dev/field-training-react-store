import { createContext, useContext, useEffect, useMemo, useReducer } from 'react'

const CartContext = createContext(null)
const STORAGE_KEY = 'novastore-cart'
const initialState = { items: [] }

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const product = action.payload
      const exists = state.items.some((item) => String(item.id) === String(product.id))
      if (exists) {
        return {
          items: state.items.map((item) =>
            String(item.id) === String(product.id)
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        }
      }
      return { items: [{ ...product, quantity: 1 }, ...state.items] }
    }
    case 'REMOVE_ITEM':
      return {
        items: state.items.filter((item) => String(item.id) !== String(action.payload))
      }
    case 'SET_QUANTITY':
      return {
        items: state.items.map((item) =>
          String(item.id) === String(action.payload.id)
            ? { ...item, quantity: Math.max(1, Number(action.payload.quantity) || 1) }
            : item
        )
      }
    case 'CLEAR_CART':
      return { items: [] }
    default:
      return state
  }
}

function createInitialState(fallback) {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')
    if (stored && Array.isArray(stored.items)) {
      return { items: stored.items }
    }
  } catch (error) {
    return fallback
  }
  return fallback
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState, createInitialState)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch (error) {
      return undefined
    }
    return undefined
  }, [state])

  const value = useMemo(() => {
    const totalItems = state.items.reduce((sum, item) => sum + item.quantity, 0)
    const totalPrice = state.items.reduce(
      (sum, item) => sum + Number(item.price || 0) * item.quantity,
      0
    )
    return {
      items: state.items,
      totalItems,
      totalPrice,
      addItem: (product) => dispatch({ type: 'ADD_ITEM', payload: product }),
      removeItem: (id) => dispatch({ type: 'REMOVE_ITEM', payload: id }),
      setQuantity: (id, quantity) =>
        dispatch({ type: 'SET_QUANTITY', payload: { id, quantity } }),
      clearCart: () => dispatch({ type: 'CLEAR_CART' })
    }
  }, [state])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}
