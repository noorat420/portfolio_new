import { navigate } from '../router.js'

// Internal link for the in-house router: renders a real <a href> (so it works
// without JS, can be opened in a new tab, and is crawlable) and handles plain
// left-clicks with navigate(). Use for "/projects", "/", "/#work" and so on.
export default function Link({ to, onClick, children, ...rest }) {
  const handleClick = (event) => {
    onClick?.(event)
    if (event.defaultPrevented || event.button !== 0) return
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    navigate(to)
  }

  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  )
}
