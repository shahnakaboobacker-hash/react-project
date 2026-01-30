import React from 'react'
import Navbar from '../Components/Navbar/Navbar'
import Ladieswear from '../Components/LadiesWear/Ladieswear'
import Menswear from '../Components/Menswear/Menswear'
import Footer from '../Components/Footer/Footer'
import Babywear from '../Components/Kidswear/Babywear'

export default function ShopePage() {
  return (
    <div>
      <Navbar/>
      <Ladieswear/>
      <Menswear/>
      <Babywear/>
      <Footer/>


    </div>
  )
}
