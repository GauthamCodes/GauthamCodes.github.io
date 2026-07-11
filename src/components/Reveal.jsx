import { useInView } from "../lib/hooks"

/**
 * Wraps children in a scroll-triggered reveal.
 * `delay` (ms) staggers siblings; `as` picks the element tag.
 */
export default function Reveal({ children, delay = 0, as: Tag = "div", className = "", ...rest }) {
  const [ref, inView] = useInView()
  return (
    <Tag
      ref={ref}
      className={`reveal ${inView ? "is-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
