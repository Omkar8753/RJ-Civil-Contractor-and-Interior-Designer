import { NavLink,Outlet } from 'react-router-dom'
import { useState } from 'react'
import { Menu,X,Phone,MessageCircle } from 'lucide-react'
import { LeadModalProvider,useLeadModal } from '../hooks/useLeadModal'
import QuoteModal from '../components/lead/QuoteModal'
import { business } from '../data/business'
import { whatsappUrl } from '../lib/estimate'

function Shell() {
  const [drawer,setDrawer]=useState(false)
  const {open}=useLeadModal()
  const nav=[['/','Showcase'],['/estimator','Cost Estimator'],['/process','Process & Materials'],['/palettes','Color Palettes']]
  const wa=whatsappUrl(business.whatsapp,'Hello RJ, I would like to discuss a project.')
  return <>
    <header className="header"><div className="container header-inner"><NavLink to="/" className="brand" aria-label="RJ home"><span className="brand-mark">RJ</span><span><strong>{business.name}</strong><small>{business.tagline}</small></span></NavLink><nav className="desktop-nav" aria-label="Main navigation">{nav.map(([to,label])=><NavLink key={to} to={to} end={to==='/'}>{label}</NavLink>)}</nav><div className="header-actions">{wa&&<a className="icon-btn" href={wa} target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle size={20}/></a>}<button className="btn btn-primary" type="button" onClick={()=>open({mode:'quote'})}>Get a Quote</button><button className="icon-btn menu-btn" type="button" aria-label="Open menu" aria-expanded={drawer} onClick={()=>setDrawer(true)}><Menu size={21}/></button></div></div></header>
    {drawer&&<div className="drawer-backdrop" onMouseDown={event=>{if(event.target===event.currentTarget)setDrawer(false)}}><aside className="drawer" role="dialog" aria-modal="true" aria-label="Mobile navigation"><div className="drawer-head"><span className="brand-mark">RJ</span><button className="icon-btn" type="button" aria-label="Close menu" onClick={()=>setDrawer(false)}><X size={21}/></button></div><nav>{nav.map(([to,label])=><NavLink key={to} to={to} end={to==='/'} onClick={()=>setDrawer(false)}>{label}</NavLink>)}</nav><button className="btn btn-primary" type="button" onClick={()=>{setDrawer(false);open({mode:'quote'})}}>Get a Quote</button>{wa&&<a className="btn btn-secondary" href={wa} target="_blank" rel="noreferrer">WhatsApp</a>}</aside></div>}
    <main><Outlet/></main>
    <footer className="footer"><div className="container footer-grid"><div><h2>RJ</h2><p>{business.name}</p><p className="muted">{business.tagline}</p></div><div><p className="eyebrow">Navigation</p>{nav.map(([to,label])=><NavLink key={to} to={to}>{label}</NavLink>)}</div><div><p className="eyebrow">Enquiries</p><button type="button" onClick={()=>open({mode:'quote'})}>Request a quotation</button><button type="button" onClick={()=>open({mode:'site'})}>Book a site visit</button></div></div></footer>
    <nav className="mobile-action-bar" aria-label="Quick actions">{business.phone&&<a href={`tel:${business.phone}`}><Phone size={18}/>Call</a>}{wa&&<a href={wa} target="_blank" rel="noreferrer"><MessageCircle size={18}/>WhatsApp</a>}<button type="button" onClick={()=>open({mode:'quote'})}>Get a Quote</button></nav>
    <QuoteModal/>
  </>
}
export default function Layout(){return <LeadModalProvider><Shell/></LeadModalProvider>}
