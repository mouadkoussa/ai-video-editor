import * as React from 'react'

interface NumberCounterProps {
  targetNumber: number
  prefix?: string
  suffix?: string
  decimals?: number
  fontSize?: number
  fontColor?: string
}

export const NumberCounter: React.FC<NumberCounterProps> = ({
  targetNumber,
  prefix = '',
  suffix = '',
  decimals = 0,
  fontSize = 48,
  fontColor = '#17251E',
}) => {
  return (
    <span
      style={{
        fontSize: `${fontSize}px`,
        fontWeight: '700',
        color: fontColor,
      }}
    >
      {prefix}{targetNumber.toLocaleString(undefined, { minimumFractionDigits: decimals })}{suffix}
    </span>
  )
}