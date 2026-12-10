const workflow=[
 ['Enquiry','Share requirements and priorities.'],
 ['Site Visit','Measure, inspect and understand constraints.'],
 ['Design & BOQ','Review drawings, scope and itemised quantities.'],
 ['Agreement','Approve scope, commercial terms and schedule.'],
 ['Civil Work','Coordinate civil execution and base preparation.'],
 ['Electrical & Plumbing','Complete services before concealed finishes.'],
 ['Finishes & Joinery','Install finishes, cabinetry and fixtures.'],
 ['Handover','Inspect work and receive closeout information.'],
] as const
const materials=['Plywood','Laminates','Hardware','Tiles/Stone','Paint','Waterproofing','Electrical']
export default function Process(){
 return <section className="section"><div className="container"><p className="eyebrow">How we work</p><h1 className="section-title">A clear path to handover</h1><div className="process-list">{workflow.map(([title,copy],index)=><article key={title}><span>0{index+1}</span><div><h2>{title}</h2><p>{copy}</p></div></article>)}</div><div className="materials-block"><p className="eyebrow">Materials</p><h2>Scope categories</h2><div className="material-grid">{materials.map((item,index)=><article className="card" key={item}><span>0{index+1}</span><h3>{item}</h3><p>Specification and suitability are confirmed according to project requirements.</p></article>)}</div><p className="muted materials-note">No brands or supplier partnerships are claimed unless confirmed by the business owner.</p></div></div></section>
}
