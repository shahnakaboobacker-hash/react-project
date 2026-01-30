import React from 'react'
import Navbar from '../Components/Navbar/Navbar'
import Carosal from '../Components/Carosal/Carosal'
import Catogory from '../Components/Catogory/Catogory'
import Launching from '../Components/Launching/Launching'
import Section from '../Components/Section/Section'
import Sale from '../Components/Sale/Sale'
import Bestseller from '../Components/Bestseller/Bestseller'
import Bestoffer from '../Components/Bestoffer/Bestoffer'
import Feature from '../Components/Features/Feature'
import Testimonial from '../Components/Testimonial/Testimonial'
import Footer from '../Components/Footer/Footer'

export default function HomePage() {
  return (
    <div>
      <Navbar/>
      <Carosal/>
      <Catogory/>
      <Launching/>
      <Section/>
      <Sale/>
      <Bestseller/>
      <Bestoffer/>
      <Feature/>
      <Testimonial/>
      <Footer/>
          </div>
  )
}
