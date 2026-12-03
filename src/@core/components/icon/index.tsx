// ** Icon Imports
import { Icon, IconProps } from '@iconify/react'

// Since @iconify/react v5, <Icon> renders an empty placeholder until it mounts, which makes icons
// flash and shift the layout on every (re)mount. Our icons are bundled locally (src/iconify-bundle,
// imported in _app.tsx), so their data is always available: `ssr` renders the SVG on the first render.
const IconifyIcon = ({ icon, ...rest }: IconProps) => {
  return <Icon icon={icon} fontSize='1.375rem' ssr {...rest} />
}

export default IconifyIcon
