// npm i react-router // waxa uu naga sacidaa in pages relood asigoo sameeynin inaa adno paga kale

//  useLocation waxa lagu ogaadaaa lokeeshanka is badalaayo
//  Link // waxa u nasaacidaa in paga ka u refareesh dhihin


import { Link, Outlet, useLocation } from 'react-router'
import React, { useEffect, useState } from 'react'


const App = () => {

  const [pageVisit,setPageVisit] = useState(0);

  const location = useLocation();

 useEffect(()=> {
 setPageVisit((pre)=> pre+1)
 },[location])

  return (
    <div>
      <nav className='space-x-4'>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </nav>
      <span>page visit {pageVisit}</span>
      <Outlet/>
    </div>
  )
}

export default App;
