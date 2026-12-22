import InstagramLink from './InstagramLink'
import {useState} from 'react'
import {MenuIcon, CloseIcon} from './icons'
import {etsy} from '../data/links'

export default function Header(){
  const [open,setOpen]=useState(false)
  const Icon=open?CloseIcon:MenuIcon
  return <header onKeyDown={e=>{if(e.key==='Escape')setOpen(false)}}>
    <div className="wrap bar">
      <a href="/#top" onClick={()=>setOpen(false)}><img src="/branding/logo.png" width="128" alt="Vivaria"/></a>
      <nav className={open?'shown':''} onClick={()=>setOpen(false)}>
        <a href="/#shop">Shop</a>
        <a href="/#field-notes">Inspiration</a>
        <a href="/#portfolio">Artwork</a>
        <a href="/#blurb">About me</a>
        <a href="/#contact">Contact</a>
      </nav>
      <div className="header-links">
        <InstagramLink iconOnly />
        <a className="store" href={etsy} target="_blank" rel="noopener noreferrer">Etsy shop ↗</a>
      </div>
      <button aria-expanded={open} aria-label="Toggle navigation" onClick={()=>setOpen(!open)}><Icon className="size-6"/></button>
    </div>
  </header>
}
