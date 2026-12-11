// src/components/CartButton.tsx
import { useStore } from '@nanostores/preact'
import { $count, openDrawer } from '../stores/cart'

export default function CartButton() {
  const count = useStore($count)
  return (
    <button class="cart-btn" onClick={openDrawer} aria-label={`Open cart, ${count} items`}>
      <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 7h14l1 14H4L5 7Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>
      {count > 0 && <span class="cart-count" aria-hidden="true">{count}</span>}
    </button>
  )
}
