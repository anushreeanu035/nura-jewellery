import { useInView } from '../hooks/useInView'

/**
 * Scroll-triggered reveal wrapper.
 * variant: 'up' (default) | 'mask' (clip-path wipe for images) | 'fade'
 */
export default function Reveal({
  as: Tag = 'div',
  variant = 'up',
  delay = 0,
  className = '',
  style,
  children,
  ...rest
}) {
  const [ref, inView] = useInView()

  const variantClass =
    variant === 'mask' ? 'reveal-mask' : variant === 'fade' ? 'reveal reveal--fade' : 'reveal'

  return (
    <Tag
      ref={ref}
      className={`${variantClass} ${inView ? 'is-visible' : ''} ${className}`.trim()}
      style={{ '--reveal-delay': `${delay}ms`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
