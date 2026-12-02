import { Breadcrumbs, Breadcrumb, Link, MenuItem } from '@midas-ds/components'

const items = [
  { id: 'start', label: 'Start', href: '#' },
  { id: 'forlanga', label: 'Du vill förlänga', href: '#' },
  { id: 'arbete', label: 'Arbete', href: '#' },
  { id: 'anstalld', label: 'Anställd', href: '#' },
  { id: 'ansok', label: 'Ansök', href: '#' },
]

export const CollapsedBreadcrumbsExample = () => (
  <div className='card'>
    <Breadcrumbs
      items={items}
      maxVisibleItems={4}
      renderOverflowItem={item => (
        <MenuItem
          id={item.id}
          href={item.href}
        >
          {item.label}
        </MenuItem>
      )}
    >
      {item => (
        <Breadcrumb id={item.id}>
          <Link href={item.href}>{item.label}</Link>
        </Breadcrumb>
      )}
    </Breadcrumbs>
  </div>
)
