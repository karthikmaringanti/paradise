import { useDispatch, useSelector } from 'react-redux'
import { selectItems, selectTotalCost, selectTotalCount, incrementQty, decrementQty, removeItem, clearCart } from '../store/cartSlice'
import { Link } from 'react-router-dom'

export default function Cart() {
  const items = useSelector(selectItems)
  const totalCount = useSelector(selectTotalCount)
  const totalCost = useSelector(selectTotalCost)
  const dispatch = useDispatch()

  return (
    <section className="cart">
      <header className="cart-header">
        <h2>Shopping Cart</h2>
        <p>{totalCount} items • Total ${totalCost.toFixed(2)}</p>
      </header>

      {items.length === 0 ? (
        <div className="empty">
          <p>Your cart is empty.</p>
          <Link to="/products" className="btn">Continue Shopping</Link>
        </div>
      ) : (
        <div className="cart-list">
          {items.map(item => (
            <div key={item.id} className="cart-row">
              <img src={item.image} alt={item.name} className="thumb" />
              <div className="details">
                <h3>{item.name}</h3>
                <p>${item.price.toFixed(2)} each</p>
              </div>
              <div className="qty">
                <button className="icon" onClick={() => dispatch(decrementQty(item.id))} aria-label="Decrease quantity">−</button>
                <span>{item.quantity}</span>
                <button className="icon" onClick={() => dispatch(incrementQty(item.id))} aria-label="Increase quantity">＋</button>
              </div>
              <div className="row-actions">
                <button className="link danger" onClick={() => dispatch(removeItem(item.id))}>Remove</button>
              </div>
            </div>
          ))}

          <div className="cart-actions">
            <button className="btn danger" onClick={() => dispatch(clearCart())}>Checkout</button>
            <Link to="/products" className="btn">Continue Shopping</Link>
          </div>
        </div>
      )}
    </section>
  )
}