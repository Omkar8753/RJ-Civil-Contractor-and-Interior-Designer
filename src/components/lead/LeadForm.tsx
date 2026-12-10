import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useState } from 'react'
import { business } from '../../data/business'
import { whatsappUrl } from '../../lib/estimate'

export type LeadFormProps = { mode:'quote'|'site'; service?:string; subject?:string; onClose:()=>void }
const baseSchema = z.object({
  name:z.string().trim().min(2,'Enter your name'),
  phone:z.string().trim().regex(/^(?:\+91[\s-]?)?[6-9]\d{9}$/,'Enter a valid Indian mobile number'),
  email:z.string().trim().email('Enter a valid email').optional().or(z.literal('')),
  locality:z.string().trim().min(2,'Enter area or locality'),
  service:z.string().min(1,'Select a service'),
  area:z.string().optional(),
  message:z.string().optional(),
  consent:z.boolean().refine(Boolean,'Consent is required'),
  website:z.string().optional(),
  date:z.string().optional(),
  time:z.string().optional(),
})
type FormData = z.infer<typeof baseSchema>

export default function LeadForm({mode,service='',subject='',onClose}:LeadFormProps) {
  const [state,setState] = useState<'idle'|'submitting'|'success'|'error'>('idle')
  const [errorMessage,setErrorMessage] = useState('')
  const schema = mode === 'site' ? baseSchema.superRefine((data,ctx)=>{
    if (!data.date) ctx.addIssue({code:'custom',path:['date'],message:'Select a preferred date'})
    if (!data.time) ctx.addIssue({code:'custom',path:['time'],message:'Select a time slot'})
  }) : baseSchema
  const {register,handleSubmit,formState:{errors}} = useForm<FormData>({
    resolver:zodResolver(schema),
    defaultValues:{service:service||'',consent:false,website:''}
  })
  async function submit(data:FormData) {
    setState('submitting'); setErrorMessage('')
    if (data.website) { setState('error'); setErrorMessage('Submission could not be completed.'); return }
    const endpoint = import.meta.env.VITE_LEAD_ENDPOINT as string|undefined
    if (!endpoint) { setState('error'); setErrorMessage('This enquiry was not sent because no secure form endpoint is configured. Please use WhatsApp or Call.'); return }
    try {
      const response = await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...data,mode,subject})})
      if (!response.ok) throw new Error('request failed')
      setState('success')
    } catch {
      setState('error'); setErrorMessage('This enquiry was not sent. The server could not confirm receipt. Please try WhatsApp or Call.')
    }
  }
  if (state === 'success') return <div className="lead-success"><h2>Enquiry received</h2><p>Thank you. The server has confirmed receipt.</p><button className="btn btn-primary" type="button" onClick={onClose}>Close</button></div>
  const whatsapp = whatsappUrl(business.whatsapp,`Hello RJ, I would like to enquire about ${subject || service || 'your services'}.`)
  return (
    <form onSubmit={handleSubmit(submit)} noValidate>
      <input type="text" {...register('website')} className="honeypot" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="form-grid">
        <div><label className="label" htmlFor="name">Name *</label><input id="name" className={`input ${errors.name?'input-error':''}`} {...register('name')} /><p className="field-error">{errors.name?.message}</p></div>
        <div><label className="label" htmlFor="phone">Indian mobile number *</label><input id="phone" inputMode="tel" className={`input ${errors.phone?'input-error':''}`} {...register('phone')} /><p className="field-error">{errors.phone?.message}</p></div>
        <div><label className="label" htmlFor="email">Email</label><input id="email" type="email" className={`input ${errors.email?'input-error':''}`} {...register('email')} /><p className="field-error">{errors.email?.message}</p></div>
        <div><label className="label" htmlFor="locality">Area / locality *</label><input id="locality" className={`input ${errors.locality?'input-error':''}`} {...register('locality')} /><p className="field-error">{errors.locality?.message}</p></div>
        <div><label className="label" htmlFor="service">Service *</label><select id="service" className={`input ${errors.service?'input-error':''}`} {...register('service')}><option value="">Select service</option><option>Residential Interiors</option><option>Civil & Turnkey Works</option><option>Modular Kitchen & Wardrobes</option><option>Structural Renovation</option></select><p className="field-error">{errors.service?.message}</p></div>
        <div><label className="label" htmlFor="area">Approximate area</label><input id="area" className="input" {...register('area')} /></div>
        {mode === 'site' && <><div><label className="label" htmlFor="date">Preferred date *</label><input id="date" type="date" className={`input ${errors.date?'input-error':''}`} {...register('date')} /><p className="field-error">{errors.date?.message}</p></div><div><label className="label" htmlFor="time">Preferred time slot *</label><select id="time" className={`input ${errors.time?'input-error':''}`} {...register('time')}><option value="">Select time</option><option>Morning</option><option>Afternoon</option><option>Evening</option></select><p className="field-error">{errors.time?.message}</p></div></>}
        <div style={{gridColumn:'1/-1'}}><label className="label" htmlFor="message">Message</label><textarea id="message" className="input" rows={4} {...register('message')} /></div>
        <div style={{gridColumn:'1/-1'}}><label className="consent"><input type="checkbox" {...register('consent')} /> I consent to being contacted about this enquiry.</label><p className="field-error">{errors.consent?.message}</p></div>
      </div>
      {state==='error' && <div className="form-alert" role="alert"><p>{errorMessage}</p>{whatsapp && <a className="btn btn-secondary" href={whatsapp} target="_blank" rel="noreferrer">Open WhatsApp</a>} {business.phone && <a className="btn btn-secondary" href={`tel:${business.phone}`}>Call</a>}</div>}
      <p className="privacy-note">Your details are used only to respond to this enquiry.</p>
      <button className="btn btn-primary" type="submit" disabled={state==='submitting'}>{state==='submitting'?'Sending…':mode==='site'?'Request site visit':'Request quotation'}</button>
    </form>
  )
}
