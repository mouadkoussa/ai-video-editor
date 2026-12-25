import * as React from 'react'

interface TextRevealProps {
  text: string
  fontSize?: number
  fontWeight?: number
  color?: string
  accentColor?: string
  staggerDelay?: number
}

export const TextReveal: React.FC<TextRevealProps> = ({
  text,
  fontSize = 48,
  fontWeight = 700,
  color = '#17251E',
  accentColor = '#16A34A',
  staggerDelay = 0,
}) => {
  const chars = text.split('')

  return (
    <span
      style={{
        fontSize: `${fontSize}px`,
        fontWeight: fontWeight.toString(),
        color: color,
        display: 'inline-block',
      }}
    >
      {chars.map((char, index) => (
        <span
          key={index}
          style={{
            display: 'inline-block',
            transition: `all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${
              (staggerDelay + index * 50) / 1000
            }s`,
          }}
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </span>
  )
}