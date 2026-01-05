import React from 'react'
import Hero from '../components/Hero'
import LatestCollection from '../components/LatestCollection'
import BestSeller from '../components/BestSeller'
import OurPolicy from '../components/OurPolicy'
import NewsletterBox from '../components/NewsletterBox'
import Integrity from '../components/Integrity'
import Discover from '../components/Discover'

const home = () => {
  return (
    <div>
      <Hero />
      <Integrity />
      <BestSeller />
      <Discover />
    </div>
  )
}

export default home
