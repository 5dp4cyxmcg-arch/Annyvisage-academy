'use client';
import { useState } from 'react';
import { navigation } from '@/data/navigation';
export const MobileMenu = () => { const [open,setOpen]=useState(false); return <div className="md:hidden"><button onClick={()=>setOpen(!open)} className="rounded border px-2 py-1">Меню</button>{open&&<div className="absolute right-4 mt-2 rounded-lg bg-white p-3 shadow">{navigation.map(n=><a className="block py-1" key={n.href} href={n.href}>{n.label}</a>)}</div>}</div>;};
