import { Link, NavLink } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { selectTotalCount } from '../store/cartSlice'
// styles are provided via App.css

export default function Header() {
  const count = useSelector(selectTotalCount)
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="brand">🌿 Paradise Nursery</Link>
        <nav>
          <ul className="nav-list">
            <li><NavLink to="/products" className={({isActive}) => isActive ? 'nav-link is-active' : 'nav-link'}>Products</NavLink></li>
            <li>
              <NavLink to="/cart" className={({isActive}) => isActive ? 'nav-link is-active' : 'nav-link'}>
                🛒 Cart <span className="cart-count">{count}</span>
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}