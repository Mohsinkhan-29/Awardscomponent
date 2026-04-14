import React, { useState } from 'react'
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import Navbar from './components/Navbar/Navbar'
import PlacesWorked from './components/PlacesWorked/PlacesWorked';
import Awards from './components/Awards/Awards'



function App() {





  return (
    <>
      <div className='bg-white dark:bg-gray-900 dark:text-white duration-200'>
        <Navbar />
       
        <Awards />
      </div>
    </>
  )
}

export default App
