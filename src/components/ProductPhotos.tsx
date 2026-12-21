import LoadingImage from './LoadingImage'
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
        {images.map(({ src, alt, cutout, sold }, position) => (
          <ListingLink key={src} url={url}>
            {Math.abs(index - position) <= 1 && (
              <LoadingImage
                className={cutout ? 'cutout' : undefined}
                loading="lazy" alt={alt} draggable={false}
                src={src.startsWith('/products/') ? `/optimized${src}.960.webp` : src}
                srcSet={src.startsWith('/products/')
                  ? `/optimized${src}.480.webp 480w, /optimized${src}.960.webp 960w`
                  : undefined}
                sizes="(max-width: 850px) 44vw, (max-width: 1320px) 29vw, 372px"
              />
            )}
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
