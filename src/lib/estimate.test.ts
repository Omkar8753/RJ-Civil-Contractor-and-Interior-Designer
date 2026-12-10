import { describe,expect,it } from 'vitest'
import { calculateEstimate,formatINR } from './estimate'

describe('estimate calculation',()=>{
  it('rounds a valid interior estimate to nearest ₹10,000',()=>{
    expect(calculateEstimate(1000,'Interior Only','Essential')).toEqual({minimum:1200000,maximum:1800000})
  })
  it('rejects areas outside the supported range',()=>{
    expect(calculateEstimate(99,'Interior Only','Essential')).toBeNull()
    expect(calculateEstimate(20001,'Interior Only','Essential')).toBeNull()
  })
  it('formats Indian currency',()=>{
    expect(formatINR(1200000)).toBe('₹12,00,000')
  })
})
