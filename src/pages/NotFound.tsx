import { Link } from 'react-router-dom'
export default function NotFound(){return <section className="section not-found"><div className="container"><p className="eyebrow">404</p><h1>Page not found</h1><p>The page you requested does not exist or may have moved.</p><Link className="btn btn-primary" to="/">Return to Showcase</Link></div></section>}
