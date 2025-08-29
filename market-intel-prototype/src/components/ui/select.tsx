import React from 'react'
export function Select({ value, onValueChange, children }:{ value:string; onValueChange:(v:string)=>void; children:React.ReactNode }){ return <div className="inline-flex items-center gap-2">{children}</div>}
export function SelectTrigger({ className='', children }:{ className?:string; children:React.ReactNode }){ return <span className={`select ${className}`}>{children}</span>}
export function SelectValue({ placeholder }:{ placeholder?:string }){ return <span>{placeholder}</span> }
export function SelectContent({ children }:{ children:React.ReactNode }){ return <span className="text-xs text-neutral-500">(静态示例)</span>}
export function SelectItem({ value, children }:{ value:string; children:React.ReactNode }){ return <span className="hidden">{children}</span>}
