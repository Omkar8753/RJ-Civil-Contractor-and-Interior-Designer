import { useSearchParams } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import SmartImage from '../components/ui/SmartImage'
import { useLeadModal } from '../hooks/useLeadModal'
import { services } from '../data/services'
import { projects, type ProjectCategory } from '../data/projects'
import { business } from '../data/business'

export default function Showcase() {
  const [params,setParams] = useSearchParams()
  const initial = params.get('service') || services[0].id
  const selected = services.find(service=>service.id===initial) || services[0]
  const category = (params.get('category') as ProjectCategory) || 'All'
  const {open} = useLeadModal()
  const categories: ProjectCategory[] = ['All','Residential','Commercial','Civil','Kitchen & Wardrobe','Renovation']

  function selectService(id:string) {
    setParams(previous=>{previous.set('service',id);return previous},{replace:true})
  }
  function selectCategory(value:ProjectCategory) {
    setParams(previous=>{
      if(value==='All') previous.delete('category')
      else previous.set('category',value)
      return previous
    },{replace:true})
  }
  const visible = category==='All'?projects:projects.filter(project=>project.category===category)

  return <>
    <section className="hero-section">
      <div className="container hero-grid">
        <div>
          <p className="eyebrow">Civil contracting · Interior design</p>
          <h1>From Foundation to Finish</h1>
          <p className="hero-copy">Integrated civil contracting and interior design for homes and commercial spaces.</p>
          {business.serviceAreas.length>0&&<p className="service-area">Serving {business.serviceAreas.join(', ')}</p>}
          <div className="hero-buttons">
            <button className="btn btn-primary" type="button" onClick={()=>open({mode:'quote'})}>Get a Quote</button>
            <button className="btn btn-secondary" type="button" onClick={()=>open({mode:'site'})}>Book a Site Visit</button>
          </div>
        </div>
        <SmartImage src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=88" alt="Premium modern residential interior" width={1400} height={1050} priority className="hero-image"/>
      </div>
    </section>
    <section className="section">
      <div className="container">
        <p className="eyebrow">Our services</p><h2 className="section-title">One team, every stage.</h2>
        <div className="service-layout">
          <div className="service-tabs" role="tablist" aria-label="Services">
            {services.map((service,index)=>(
              <button key={service.id} id={`tab-${service.id}`} role="tab" aria-selected={selected.id===service.id}
                aria-controls="service-panel" tabIndex={selected.id===service.id?0:-1}
                onClick={()=>selectService(service.id)}
                onKeyDown={event=>{
                  if(event.key==='ArrowRight'||event.key==='ArrowDown'||event.key==='ArrowLeft'||event.key==='ArrowUp'){
                    event.preventDefault()
                    const next=(index+(event.key==='ArrowRight'||event.key==='ArrowDown'?1:-1)+services.length)%services.length
                    selectService(services[next].id)
                    document.getElementById(`tab-${services[next].id}`)?.focus()
                  }
                }}>
                <span>0{index+1}</span>{service.name}
              </button>
            ))}
          </div>
          <div className="service-panel" id="service-panel" role="tabpanel" aria-labelledby={`tab-${selected.id}`}>
            <SmartImage src={selected.image} alt={selected.name} width={900} height={600} className="service-image"/>
            <div>
              <p className="eyebrow">Scope</p><h3>{selected.name}</h3><p className="muted">{selected.description}</p>
              <div className="deliverables"><strong>Deliverables</strong><ul>{selected.deliverables.map(item=><li key={item}>{item}</li>)}</ul></div>
              <p><strong>Indicative timeline:</strong> {selected.timeline}</p>
              <button className="btn btn-primary" type="button" onClick={()=>open({mode:'quote',service:selected.name,subject:selected.name})}>Quote This Service <ArrowRight size={17}/></button>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section className="section portfolio-section">
      <div className="container">
        <p className="eyebrow">Selected work</p><h2 className="section-title">Project studies</h2>
        <p className="sample-note">SAMPLE projects for development — not presented as completed customer work.</p>
        <div className="filters" aria-label="Project categories">
          {categories.map(item=><button key={item} type="button" className={category===item?'active':''} aria-pressed={category===item} onClick={()=>selectCategory(item)}>{item}</button>)}
        </div>
        <div className="project-grid">
          {visible.map(project=><article className="project-card" key={project.id}>
            <SmartImage src={project.image} alt={`${project.title} sample project`} width={900} height={675} className="project-image"/>
            <div><p className="eyebrow">SAMPLE · {project.category}</p><h3>{project.title}</h3>
              <dl><div><dt>Location</dt><dd>{project.location}</dd></div><div><dt>Area</dt><dd>{project.area}</dd></div><div><dt>Scope</dt><dd>{project.scope}</dd></div><div><dt>Duration</dt><dd>{project.duration}</dd></div></dl>
              <details><summary>View project details</summary><p>{project.summary}</p><strong>Scope</strong><ul>{project.deliverables.map(item=><li key={item}>{item}</li>)}</ul><strong>Materials</strong><p>{project.materials.join(', ')}</p><div className="swatches">{project.colors.map(color=><span key={color} style={{background:color}} title={color}/>)}</div>{project.before&&project.after&&<div className="before-after"><img src={project.before} alt="Before sample" loading="lazy"/><img src={project.after} alt="After sample" loading="lazy"/></div>}<button className="btn btn-secondary" type="button" onClick={()=>open({mode:'quote',subject:`Similar to ${project.title}`})}>Request a Similar Project</button></details>
            </div>
          </article>)}
        </div>
      </div>
    </section>
  </>
}
