import ListingLink from './ListingLink'
import { useRef, useState } from 'react'
import { ChevronIcon } from './icons'
import type { Product } from '../data/links'

export default function ProductPhotos({ product }: { product: Product }) {
  const { name, images, url } = product
  const track = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(0)
  const multiple = images.length > 1

  function showImage(position: number) {
    const row = track.current
    if (!row) return
    row.scrollLeft = position * row.clientWidth
  }

  return (
    <div className="photo" role="group" aria-label={name}>
      <div className="photo-track" ref={track}
        onScroll={({ currentTarget: row }) => setIndex(Math.max(0, Math.min(images.length - 1, Math.round(row.scrollLeft / row.clientWidth))))}>
        {images.map(({ src, alt, cutout, sold }) => (
          <ListingLink key={src} url={url}>
            <img className={cutout ? 'cutout' : undefined} loading="lazy" src={src} alt={alt} draggable={false}/>
            {sold && <span className="sold-badge">Sold</span>}
          </ListingLink>
        ))}
      </div>
      {multiple && (
        <>
          <button type="button" className="photo-arrow previous" aria-label="Previous image"
            onClick={() => showImage((index + images.length - 1) % images.length)}>
            <ChevronIcon className="size-4 rotate-180" />
          </button>
          <button type="button" className="photo-arrow next" aria-label="Next image"
            onClick={() => showImage((index + 1) % images.length)}>
            <ChevronIcon className="size-4" />
          </button>
          <span className="photo-position" aria-live="polite" aria-atomic="true">
            {index + 1} / {images.length}
          </span>
        </>
      )}
    </div>
  )
}
