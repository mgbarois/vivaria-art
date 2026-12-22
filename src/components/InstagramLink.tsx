import { instagram } from '../data/links'
import { InstagramIcon } from './icons'

export default function InstagramLink({ iconOnly = false }: { iconOnly?: boolean }) {
  return (
    <a className="instagram-link" href={instagram} target="_blank" rel="noopener noreferrer"
      aria-label="Follow @vivaria.art on Instagram (opens in a new tab)">
      <InstagramIcon />
      {!iconOnly && <span>@vivaria.art ↗</span>}
    </a>
  )
}
