import * as React from 'react'

interface ShapeTransitionProps {
  isActive: boolean
  shape?: 'circle' | 'rectangle'
  duration?: number
}

export const ShapeTransition: React.FC<ShapeTransitionProps> = ({
  isActive,
  shape = 'circle',
  duration = 400,
}) => {
  if (!isActive) return null

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 9999,
        background: '#16A34A',
        opacity: 1,
      }}
    />
  )
}