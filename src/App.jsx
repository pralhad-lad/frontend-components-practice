import React from 'react'
import AboutSection from './Components/AboutSection'
import AboutUs from './Components/AboutUs'

const App = () => {
  return (
    <div>
      <AboutSection/>
      <hr className='mt-10 mb-10'/>
      <br />
      <AboutUs/>
    </div>
  )
}

export default App