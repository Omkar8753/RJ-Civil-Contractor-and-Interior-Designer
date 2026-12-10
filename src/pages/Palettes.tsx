import { useState } from 'react'
import { palettes } from '../data/palettes'
import { useLeadModal } from '../hooks/useLeadModal'
export default function Palettes(){
 const [selected,setSelected]=useState(palettes[0].id)
 const palette=palettes.find(item=>item.id===selected)||palettes[0]
 const {open}=useLeadModal()
 return <section className="section palette-page"><div className="container"><p className="eyebrow">Interior direction</p><h1 className="section-title">Material palettes</h1><div className="palette-layout"><div className="palette-tabs" role="tablist" aria-label="Interior palettes">{palettes.map((item,index)=><button key={item.id} type="button" role="tab" aria-selected={item.id===selected} onClick={()=>setSelected(item.id)}><span>0{index+1}</span>{item.name}</button>)}</div><article className="palette-panel" role="tabpanel"><p className="eyebrow">Selected palette</p><h2>{palette.name}</h2><p className="muted">{palette.description}</p><div className="palette-swatches">{palette.colors.map(color=><div key={color.hex}><span style={{background:color.hex}}/><strong>{color.name}</strong><code>{color.hex}</code></div>)}</div><h3>Suggested materials</h3><ul className="material-list">{palette.materials.map(item=><li key={item}>{item}</li>)}</ul><button className="btn btn-primary" type="button" onClick={()=>open({mode:'quote',subject:`Palette: ${palette.name}`})}>Request a Quote for This Palette</button></article></div></div></section>
}
