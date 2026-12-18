import type { ReactNode } from 'react'

export default function ListingLink({ url, children }: { url?: string; children: ReactNode }) {
  if (!url) return <div>{children}</div>
  return <a href={url} target="_blank" rel="noopener noreferrer" draggable={false}>{children}</a>
}
