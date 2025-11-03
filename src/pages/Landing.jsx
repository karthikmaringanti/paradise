import { Link } from 'react-router-dom'

export default function Landing() {
  return (
    <section className="landing" aria-label="Paradise Nursery">
      <div className="landing-hero">
        <div className="overlay" />
        <div className="content">
          <h1>Paradise Nursery</h1>
          <p>Your one-stop shop for beautiful houseplants. Bring nature indoors with curated indoor, outdoor, flowering, and succulent plants.</p>
          <Link to="/products" className="btn primary">Get Started</Link>
        </div>
      </div>
    </section>
  )
}