import React, { lazy, Suspense } from 'react'
import {BrowserRouter,Route, Routes,Link } from 'react-router-dom'
// import Home from './Home'
// import About from './About'
// import Contact from './Contact'

const Home=lazy(()=>import("./Home"))
const Contact=lazy(()=>import("./Contact"))
const About=lazy(()=>import("./About"))


const LazyLoading = () => {
  return (
    <>
       <BrowserRouter>
       <Suspense fallback={
    <img src="data:image/png;base64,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"></img>}>
       
       <nav>
        <Link to="/"> HomePage</Link>
        <Link to="/contact">  ContactPage</Link>
        <Link to="/about"> AboutPage</Link>
      </nav>


     <Routes>
<Route path='/' element={<Home/>   }/> 
<Route path='/contact' element={<Contact/>   }/> 
<Route path='/about' element={<About/>    }/> 
 

     </Routes>
     </Suspense>
      </BrowserRouter> 
      
    </>
  )
}

export default LazyLoading