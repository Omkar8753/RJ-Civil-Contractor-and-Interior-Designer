import { useState } from 'react'
import { calculateEstimate,formatINR,whatsappUrl,type Scope,type Finish,verified } from '../lib/estimate'
import { useLeadModal } from '../hooks/useLeadModal'
import { business } from '../data/business'

export default function Estimator(){
  const [area,setArea]=useState('')
  const [scope,setScope]=useState<Scope>('Interior Only')
  const [finish,setFinish]=useState<Finish>('Essential')
  const [touched,setTouched]=useState(false)
  const {open}=useLeadModal()
  const value=Number(area)
  const invalid=touched&&(area===''||!Number.isFinite(value)||value<100||value>20000)
  const result=calculateEstimate(value,scope,finish)
  const wa=whatsappUrl(business.whatsapp,`Hello RJ, please help with an estimate for ${area||'[area]'} sq. ft., ${scope}, ${finish} finish.`)
  return <section className="section estimator-page"><div className="container"><p className="eyebrow">Planning tool</p><h1 className="section-title">Cost Estimator</h1><div className="estimator-grid"><div className="card estimator-form"><div><label className="label" htmlFor="area">Area in sq. ft. *</label><input id="area" className={`input ${invalid?'input-error':''}`} type="number" min="100" max="20000" inputMode="numeric" value={area} onBlur={()=>setTouched(true)} onChange={event=>{setArea(event.target.value);setTouched(false)}}/><p className="field-error">{invalid?'Enter an area from 100 to 20,000 sq. ft.':''}</p></div><div><span className="label">Project scope *</span><div className="choice-stack">{(['Interior Only','Civil + Interior Turnkey','Civil & Renovation'] as Scope[]).map(item=><label key={item} className={scope===item?'choice active':'choice'}><input type="radio" name="scope" value={item} checked={scope===item} onChange={()=>setScope(item)}/>{item}</label>)}</div></div><div><span className="label">Finish *</span><div className="choice-row">{(['Essential','Premium','Luxury'] as Finish[]).map(item=><label key={item} className={finish===item?'choice active':'choice'}><input type="radio" name="finish" value={item} checked={finish===item} onChange={()=>setFinish(item)}/>{item}</label>)}</div></div></div><aside className="estimate-result card" aria-live="polite">{verified&&result&&area&&!invalid?<><p className="eyebrow">Estimated range</p><h2>{formatINR(result.minimum)} – {formatINR(result.maximum)}</h2></>:<><p className="eyebrow">SAMPLE RATES</p><h2>Request an Estimate</h2><p className="muted">The planning rates are not owner-approved and are not shown in production.</p></>}<p className="disclaimer">Approximate budget only. Excludes GST, society/municipal charges, appliances and loose furniture unless stated. Final quotation follows a site visit.</p><div className="result-actions"><button className="btn btn-primary" type="button" onClick={()=>open({mode:'quote',subject:`Estimate enquiry: ${area} sq. ft., ${scope}, ${finish}`})}>Request an Estimate</button>{wa&&<a className="btn btn-secondary" href={wa} target="_blank" rel="noreferrer">WhatsApp Estimate</a>}<button className="btn btn-secondary" type="button" onClick={()=>open({mode:'site',subject:`Site visit for ${area||''} sq. ft. ${scope}`})}>Book a Site Visit</button></div></aside></div></div></section>
}
