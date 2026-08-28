import { logoSvg } from '@/lib/assets'


export function Logo({ className = '' }) {
  return (
    <img
      src={logoSvg}
      alt="Flora & Fauna Munnar Eco Park"
      className={className}
    />
  )
}
