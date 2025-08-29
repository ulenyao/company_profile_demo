import React from 'react'
export function Button({ children, className='', variant='default', ...rest }:{ children:React.ReactNode; className?:string; variant?:'default'|'outline'|'secondary' } & React.ButtonHTMLAttributes<HTMLButtonElement>){
  const styles = variant==='outline' ? 'btn' : variant==='secondary' ? 'btn' : 'btn btn-primary'
  return <button className={`${styles} ${className}`} {...rest}>{children}</button>
}
