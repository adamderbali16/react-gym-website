import React from 'react'
import HomeHero from '../../components/HomeHero/HomeHero'
import HomeServices from '../../components/HomeServices/HomeServices'
import HomeTrainers from '../../components/HomeTrainers/HomeTrainers'

const Home = () => {
  return (
    <div>
        <section><HomeHero/></section>
        <section><HomeServices/></section>
        <section><HomeTrainers/></section>
    </div>
  )
}

export default Home
