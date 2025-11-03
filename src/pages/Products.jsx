import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { products, categories } from '../data/products'
import { addItem } from '../store/cartSlice'

export default function Products() {
  const [category, setCategory] = useState('All')
  const dispatch = useDispatch()

  const filtered = category === 'All' ? products : products.filter(p => p.category === category)

  return (
    <section className="products">
      <div className="products-header">
        <h2>Shop Houseplants</h2>
        <div className="filters">
          <label>
            Category:
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option>All</option>
              {categories.map(c => (<option key={c}>{c}</option>))}
            </select>
          </label>
        </div>
      </div>

      <div className="grid">
        {filtered.map(p => (
          <article key={p.id} className="card product">
            <img src={p.image} alt={p.name} />
            <div className="info">
              <h3>{p.name}</h3>
              <p className="price">${p.price.toFixed(2)}</p>
              <button className="btn" onClick={() => dispatch(addItem(p))}>Add to Cart</button>
            </div>
            <span className="badge">{p.category}</span>
          </article>
        ))}
      </div>
    </section>
  )
}