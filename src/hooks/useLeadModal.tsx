import { createContext,useContext,useState,type ReactNode } from 'react'
export type LeadOptions = { mode?:'quote'|'site'; service?:string; subject?:string }
type ContextValue = { options:LeadOptions|null; open:(options?:LeadOptions)=>void; close:()=>void }
const Context = createContext<ContextValue|null>(null)
export function LeadModalProvider({children}:{children:ReactNode}) {
  const [options,setOptions] = useState<LeadOptions|null>(null)
  return <Context.Provider value={{options,open:(next?:LeadOptions)=>setOptions(next??{}),close:()=>setOptions(null)}}>{children}</Context.Provider>
}
export function useLeadModal() {
  const context = useContext(Context)
  if (!context) throw new Error('useLeadModal must be used within LeadModalProvider')
  return context
}
