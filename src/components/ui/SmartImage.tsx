import { useState } from 'react'
type Props = { src:string; alt:string; width:number; height:number; priority?:boolean; className?:string }
export default function SmartImage({src,alt,width,height,priority=false,className=''}:Props) {
  const [failed,setFailed] = useState(false)
  return failed ? (
    <div className={`image-fallback ${className}`} style={{aspectRatio:`${width}/${height}`}} role="img" aria-label={alt}>
      <span>RJ</span><small>Image unavailable</small>
    </div>
  ) : <img src={src} alt={alt} width={width} height={height} loading={priority?'eager':'lazy'} fetchPriority={priority?'high':'auto'} onError={()=>setFailed(true)} className={className} />
}
