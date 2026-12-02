import type { ImgHTMLAttributes } from 'react'

type StaticImport = { src: string }

interface ImageProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  src: string | StaticImport
  fill?: boolean
  priority?: boolean
}

export default function Image({ src, fill, priority: _priority, className = '', ...rest }: ImageProps) {
  const resolvedSrc = typeof src === 'string' ? src : src.src
  const combinedClass = fill ? `absolute inset-0 h-full w-full ${className}`.trim() : className
  return <img src={resolvedSrc} className={combinedClass} {...rest} />
}
