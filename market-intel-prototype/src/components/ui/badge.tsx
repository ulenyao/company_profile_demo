import React from 'react'
export function Badge({ children, className='', variant='default' }:{ children:React.ReactNode; className?:string; variant?:'default'|'secondary'|'outline' }){
  const base='badge'
  const style = variant==='secondary' ? base+' bg-neutral-100' : variant==='outline' ? base : base
  return <span className={`${style} ${className}`}>{children}</span>
}
