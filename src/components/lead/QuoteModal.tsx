import { useEffect,useRef } from 'react'
import { X } from 'lucide-react'
import LeadForm from './LeadForm'
import { useLeadModal } from '../../hooks/useLeadModal'
export default function QuoteModal() {
  const {options,close} = useLeadModal()
  const ref = useRef<HTMLDivElement>(null)
  useEffect(()=>{
    if (!options) return
    const onKey=(event:KeyboardEvent)=>{if(event.key==='Escape') close()}
    document.addEventListener('keydown',onKey)
    document.body.style.overflow='hidden'
    ref.current?.focus()
    return ()=>{document.removeEventListener('keydown',onKey);document.body.style.overflow=''}
  },[options,close])
  if (!options) return null
  return <div className="modal-backdrop" role="presentation" onMouseDown={event=>{if(event.target===event.currentTarget) close()}}><div className="modal" role="dialog" aria-modal="true" aria-labelledby="lead-title" tabIndex={-1} ref={ref}><div className="modal-head"><div><p className="eyebrow">{options.mode==='site'?'Site visit':'Quotation'}</p><h2 id="lead-title">{options.mode==='site'?'Book a site visit':'Request a quote'}</h2></div><button className="icon-btn" type="button" aria-label="Close" onClick={close}><X size={20}/></button></div><LeadForm mode={options.mode||'quote'} service={options.service} subject={options.subject} onClose={close}/></div></div>
}
