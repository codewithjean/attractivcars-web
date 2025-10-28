import React from 'react'

interface CarIconProps {
  className?: string
  color?: string
}

export function CarIcon({ className = "w-16 h-16", color = "#3B82F6" }: CarIconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Car body */}
      <path
        d="M15 25 L25 20 L75 20 L85 25 L85 40 L80 45 L20 45 L15 40 Z"
        fill={color}
        stroke="#1E40AF"
        strokeWidth="1"
      />
      {/* Windshield */}
      <path
        d="M25 20 L30 25 L70 25 L75 20"
        fill="#E5E7EB"
        stroke="#9CA3AF"
        strokeWidth="0.5"
      />
      {/* Side windows */}
      <rect x="30" y="25" width="40" height="15" fill="#E5E7EB" stroke="#9CA3AF" strokeWidth="0.5" />
      {/* Wheels */}
      <circle cx="25" cy="45" r="8" fill="#1F2937" stroke="#111827" strokeWidth="1" />
      <circle cx="75" cy="45" r="8" fill="#1F2937" stroke="#111827" strokeWidth="1" />
      {/* Wheel centers */}
      <circle cx="25" cy="45" r="4" fill="#6B7280" />
      <circle cx="75" cy="45" r="4" fill="#6B7280" />
      {/* Headlights */}
      <circle cx="20" cy="30" r="3" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="0.5" />
      <circle cx="80" cy="30" r="3" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="0.5" />
      {/* Grille */}
      <rect x="20" y="25" width="60" height="3" fill="#374151" />
    </svg>
  )
}

export function SUVIcon({ className = "w-16 h-16", color = "#3B82F6" }: CarIconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* SUV body - taller */}
      <path
        d="M15 20 L25 15 L75 15 L85 20 L85 40 L80 50 L20 50 L15 40 Z"
        fill={color}
        stroke="#1E40AF"
        strokeWidth="1"
      />
      {/* Windshield */}
      <path
        d="M25 15 L30 20 L70 20 L75 15"
        fill="#E5E7EB"
        stroke="#9CA3AF"
        strokeWidth="0.5"
      />
      {/* Side windows - taller */}
      <rect x="30" y="20" width="40" height="20" fill="#E5E7EB" stroke="#9CA3AF" strokeWidth="0.5" />
      {/* Wheels - larger */}
      <circle cx="25" cy="50" r="10" fill="#1F2937" stroke="#111827" strokeWidth="1" />
      <circle cx="75" cy="50" r="10" fill="#1F2937" stroke="#111827" strokeWidth="1" />
      {/* Wheel centers */}
      <circle cx="25" cy="50" r="5" fill="#6B7280" />
      <circle cx="75" cy="50" r="5" fill="#6B7280" />
      {/* Headlights */}
      <circle cx="20" cy="25" r="3" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="0.5" />
      <circle cx="80" cy="25" r="3" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="0.5" />
      {/* Grille */}
      <rect x="20" y="20" width="60" height="3" fill="#374151" />
      {/* Roof rack */}
      <rect x="30" y="12" width="40" height="2" fill="#6B7280" />
    </svg>
  )
}

export function SedanIcon({ className = "w-16 h-16", color = "#3B82F6" }: CarIconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Sedan body - lower profile */}
      <path
        d="M15 30 L25 25 L75 25 L85 30 L85 40 L80 45 L20 45 L15 40 Z"
        fill={color}
        stroke="#1E40AF"
        strokeWidth="1"
      />
      {/* Windshield */}
      <path
        d="M25 25 L30 30 L70 30 L75 25"
        fill="#E5E7EB"
        stroke="#9CA3AF"
        strokeWidth="0.5"
      />
      {/* Side windows */}
      <rect x="30" y="30" width="40" height="10" fill="#E5E7EB" stroke="#9CA3AF" strokeWidth="0.5" />
      {/* Wheels */}
      <circle cx="25" cy="45" r="7" fill="#1F2937" stroke="#111827" strokeWidth="1" />
      <circle cx="75" cy="45" r="7" fill="#1F2937" stroke="#111827" strokeWidth="1" />
      {/* Wheel centers */}
      <circle cx="25" cy="45" r="3" fill="#6B7280" />
      <circle cx="75" cy="45" r="3" fill="#6B7280" />
      {/* Headlights */}
      <circle cx="20" cy="35" r="2" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="0.5" />
      <circle cx="80" cy="35" r="2" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="0.5" />
      {/* Grille */}
      <rect x="20" y="30" width="60" height="2" fill="#374151" />
    </svg>
  )
}

export function HatchbackIcon({ className = "w-16 h-16", color = "#3B82F6" }: CarIconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Hatchback body */}
      <path
        d="M15 25 L25 20 L70 20 L75 25 L75 40 L70 45 L20 45 L15 40 Z"
        fill={color}
        stroke="#1E40AF"
        strokeWidth="1"
      />
      {/* Windshield */}
      <path
        d="M25 20 L30 25 L70 25 L75 20"
        fill="#E5E7EB"
        stroke="#9CA3AF"
        strokeWidth="0.5"
      />
      {/* Side windows */}
      <rect x="30" y="25" width="40" height="15" fill="#E5E7EB" stroke="#9CA3AF" strokeWidth="0.5" />
      {/* Wheels */}
      <circle cx="25" cy="45" r="7" fill="#1F2937" stroke="#111827" strokeWidth="1" />
      <circle cx="70" cy="45" r="7" fill="#1F2937" stroke="#111827" strokeWidth="1" />
      {/* Wheel centers */}
      <circle cx="25" cy="45" r="3" fill="#6B7280" />
      <circle cx="70" cy="45" r="3" fill="#6B7280" />
      {/* Headlights */}
      <circle cx="20" cy="30" r="2" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="0.5" />
      <circle cx="75" cy="30" r="2" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="0.5" />
      {/* Grille */}
      <rect x="20" y="25" width="55" height="2" fill="#374151" />
    </svg>
  )
}
