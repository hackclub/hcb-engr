import Image from 'next/image'

export default function Screenshot({ src, alt }) {
  return (
    <a
      href={src.src}
      target="_blank"
      rel="noopener noreferrer"
      title="Open full-size screenshot"
      style={{ display: 'block', margin: '1.5rem 0', cursor: 'zoom-in' }}
    >
      <Image
        src={src}
        alt={alt}
        unoptimized
        style={{
          display: 'block',
          width: '100%',
          height: 'auto',
          maxHeight: 'none',
          borderRadius: 12
        }}
      />
    </a>
  )
}
