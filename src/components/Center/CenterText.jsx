import React from 'react'
import HeroText from './HeroText'
import Subheading from './Subheading'

const CenterText = () => {
  return (
    <div className='absolute top-1/2 left-1/2 translate-x-[-50%] translate-y-[-50%]'>
      <HeroText />
      <Subheading />
    </div>
  )
}

export default CenterText