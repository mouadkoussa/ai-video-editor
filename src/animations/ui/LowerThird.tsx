import * as React from 'react'

interface LowerThirdProps {
  name: string
  title: string
  isVisible: boolean
}

export const LowerThird: React.FC<LowerThirdProps> = ({
  name,
  title,
  isVisible,
}) => {
  if (!isVisible) return null

  return (
    <div
      style={{
        position: 'absolute',
        bottom: '15%',
        left: '5%',
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        padding: '16px 24px',
        background: 'rgba(23, 37, 30, 0.95)',
        borderRadius: '12px',
        borderLeft: '4px solid #16A34A',
        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.5)',
      }}
    >
      <div>
        <div style={{ fontSize: '36px', fontWeight: '700', color: '#FFFFFF' }}>{name}</div>
        <div style={{ fontSize: '26px', fontWeight: '500', color: '#86EFAC' }}>{title}</div>
      </div>
    </div>
  )
}