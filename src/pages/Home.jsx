import React from 'react'
import Header from '../components/Header'
import Banner from '../components/Banner'
import Category from '../components/Category'
import Latest from '../components/Latest'
import Subhome from '../components/Subhome'

const Home = () => {
  return (
    <div>
      <Banner/>
      <Category/>
      <Latest/>
      <Subhome/>
    </div>
  )
}

export default Home
