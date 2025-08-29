import React, { useState } from 'react'
export function Tabs({ value, onValueChange, children }:{ value:string; onValueChange:(v:string)=>void; children:React.ReactNode }){
  return <div data-tabs>{children}</div>
}
export function TabsList({ className='', children }:{ className?:string; children:React.ReactNode }){ return <div className={`tabs-list ${className}`}>{children}</div>}
export function TabsTrigger({ value, children }:{ value:string; children:React.ReactNode }){
  return <button className="tabs-trigger" data-value={value}>{children}</button>
}
export function TabsContent({ value, children, className='' }:{ value:string; children:React.ReactNode; className?:string }){ return <div data-content={value} className={className}>{children}</div>}
