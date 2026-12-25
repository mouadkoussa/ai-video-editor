import * as React from 'react'

interface AnimatedIconProps {
  path: string
  size?: number
  strokeColor?: string
  fillColor?: string
}

export const AnimatedIcon: React.FC<AnimatedIconProps> = ({
  path,
  size = 48,
  strokeColor = '#16A34A',
  fillColor = 'rgba(134, 239, 172, 0.15)',
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      style={{ overflow: 'visible' }}
    >
      <path
        d={path}
        stroke={strokeColor}
        strokeWidth="2"
        fill={fillColor}
      />
    </svg>
  )
}