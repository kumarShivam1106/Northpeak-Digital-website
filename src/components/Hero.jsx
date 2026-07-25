import React from 'react'
import Lefthero from './Lefthero'
import Righthero from './Righthero'
const hero = () => {
  return (
    <section id='hero'>
        <div className='flex'>
            <Lefthero/>
            <Righthero/>
        </div>
    </section>
  )
}

export default hero
