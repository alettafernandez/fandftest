export function SplitHeading({
  sans,
  serif,
  className = '',
  sansClassName = 'text-3xl sm:text-4xl md:text-5xl lg:text-6xl',
  serifClassName = 'text-3xl sm:text-4xl md:text-5xl lg:text-6xl',
  light = false,
  uppercase = true,
}) {
  const color = light ? 'text-white' : 'text-black'
  const sansTransform = uppercase ? 'heading-sans-upper' : ''
  return (
    <div className={className}>
      <h2 className={`heading-sans ${sansTransform} ${sansClassName} ${color}`}>{sans}</h2>
      <p className={`heading-serif ${serifClassName} ${color} -mt-1`}>{serif}</p>
    </div>
  )
}
