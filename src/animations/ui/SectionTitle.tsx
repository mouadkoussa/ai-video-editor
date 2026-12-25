import * as React from 'react'

interface SectionTitleProps {
  title: string
  subtitle?: string
  isVisible: boolean
}

export const SectionTitle: React.FC<SectionTitleProps> = ({
  title,
  subtitle,
  isVisible,
}) => {
  if (!isVisible) return null

  return (
    <div
      style={{
        position: 'absolute',
        top: '40%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        zIndex: 100,
        padding: '48px 64px',
        background: '#17251E',
        borderRadius: '16px',
        textAlign: 'center',
      }}
    >
      <h2 style={{ fontSize: '56px', fontWeight: '600', color: '#FFFFFF', margin: 0 }}>{title}</h2>
      {subtitle && <p style={{ fontSize: '28px', color: '#9CA3AF', margin: '16px 0 0 0' }}>{subtitle}</p>}
    </div>
  )
}