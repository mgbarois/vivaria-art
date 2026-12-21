import { useState, type ImgHTMLAttributes } from 'react'

type Props = ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }

export default function LoadingImage({ src, alt, ...props }: Props) {
  const [finished, setFinished] = useState('')
  return (
    <img {...props} src={src} alt={alt} decoding="async"
      data-loading={finished !== src}
      onLoad={() => setFinished(src)}
      onError={() => setFinished(src)}
    />
  )
}
