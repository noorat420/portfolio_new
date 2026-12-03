import {
  LuAtom,
  LuBot,
  LuCloud,
  LuDatabase,
  LuGithub,
  LuGlobe,
  LuLinkedin,
  LuMail,
  LuMapPin,
  LuMessageSquareText,
  LuPalette,
  LuPhone,
  LuPlug,
  LuScanSearch,
  LuSquareKanban,
  LuTerminal,
} from 'react-icons/lu'

// Icons referenced by name from src/data/*.js. Add an import here when a data
// file uses a new icon (unknown names render nothing).
const ICONS = {
  LuAtom,
  LuBot,
  LuCloud,
  LuDatabase,
  LuGithub,
  LuGlobe,
  LuLinkedin,
  LuMail,
  LuMapPin,
  LuMessageSquareText,
  LuPalette,
  LuPhone,
  LuPlug,
  LuScanSearch,
  LuSquareKanban,
  LuTerminal,
}

// Decorative icon by name; always hidden from assistive tech (label the parent).
export default function Icon({ name, className = 'size-5' }) {
  const Component = ICONS[name]
  return Component ? <Component aria-hidden="true" className={className} /> : null
}
