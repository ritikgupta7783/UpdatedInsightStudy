import React from 'react'

import Branch from '../container/Branch.jsx'
import AutoScrollBanner from '../container/Banner.jsx'

const Homepage = () => {
  return (
    <div>
      <AutoScrollBanner />
      <Branch/>
    </div>
  )
}

export default Homepage