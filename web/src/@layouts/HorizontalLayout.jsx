import classnames from 'classnames'

import { HorizontalNavProvider } from '@menu/contexts/horizontalNavContext'

import LayoutContent from './components/horizontal/LayoutContent'

import { horizontalLayoutClasses } from './utils/layoutClasses'

const HorizontalLayout = props => {
  // Props
  const { header, footer, background, children } = props

  return (
    <div className={classnames(horizontalLayoutClasses.root, 'flex flex-auto')}>
      <HorizontalNavProvider>
        <div className={classnames(horizontalLayoutClasses.contentWrapper, 'flex flex-col is-full')}>
          {background || null}
          {header || null}
          <LayoutContent>{children}</LayoutContent>
          {footer || null}
        </div>
      </HorizontalNavProvider>
    </div>
  )
}

export default HorizontalLayout
