import classnames from 'classnames'

import { horizontalLayoutClasses } from '@layouts/utils/layoutClasses'

const Navbar = ({ children }) => {
  return (
    <div className={classnames(horizontalLayoutClasses.navbar, 'flex items-center justify-between is-full')}>
      {children}
    </div>
  )
}

export default Navbar
