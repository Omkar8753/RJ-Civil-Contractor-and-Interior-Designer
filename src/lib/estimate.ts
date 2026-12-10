export type Scope = 'Interior Only' | 'Civil + Interior Turnkey' | 'Civil & Renovation'
export type Finish = 'Essential' | 'Premium' | 'Luxury'
export const verified = false
const rates: Record<Scope, Record<Finish,[number,number]>> = {
  'Interior Only': { Essential:[1200,1800], Premium:[1800,2800], Luxury:[2800,4500] },
  'Civil + Interior Turnkey': { Essential:[2200,3000], Premium:[3000,4500], Luxury:[4500,7000] },
  'Civil & Renovation': { Essential:[700,1200], Premium:[1200,2000], Luxury:[2000,3200] },
}
export function calculateEstimate(area:number, scope:Scope, finish:Finish) {
  if (!Number.isFinite(area) || area < 100 || area > 20000) return null
  const [low,high] = rates[scope][finish]
  return { minimum: Math.round((area*low)/10000)*10000, maximum: Math.round((area*high)/10000)*10000 }
}
export function formatINR(value:number) {
  return new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(value)
}
export function whatsappUrl(phone:string,message:string) {
  if (!phone) return ''
  return `https://wa.me/${phone.replace(/\D/g,'')}?text=${encodeURIComponent(message)}`
}
