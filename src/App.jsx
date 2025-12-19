import React from 'react'
import Home from './Home'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Parda from './Parda'
import About from './About'
import Naski from './Naski'
import Tel from './Tel'
import Com from './Com'
import Dohtr from './Dohtr'
import Oshpaz from './Oshpaz'
import Nimcha from './Nimcha'
import Fartug from './Fartug'
import Kurtka from './Kurtka'
import Kepka from './Kepka'
import Iktakoyne from './Iktakoyne'
import Nimchaa from './Nimchaa'


const router = createBrowserRouter([
  {
    path:"/",
    element: <Home/>
  },

    {
    path:"/parda",
    element: <Parda/>
  },
  
  {
    path:"/aboute",
    element: <About/>
  },

  {
    path:"/naski",
    element: <Naski/>
  },

{
    path:"/tel",
    element: <Tel/>
},

{
  path:"/com",
  element: <Com/>
},

{
  path:"/Batafsil/Dohtr",
  element: <Dohtr/>
},

{
  path:"/Batafsil/Oshpaz",
  element: <Oshpaz/>
},

{
  path:"/Batafsil/Nimcha",
  element: <Nimcha/>
},

{
  path:"/Batafsil/Fartug",
  element: <Fartug/>
},

{
  path:"/Batafsil/Kurtka",
  element: <Kurtka/>
},

{
  path:"/Batafsil/Kepka",
  element: <Kepka/>
},

{
  path:"/Batafsil/Iktakoyne",
  element: <Iktakoyne/>
},

{
  path:"/Batafsil/Nimchaa",
  element: <Nimchaa/>
}

])


function App() {
  return (
    <div>
      <RouterProvider router={router}></RouterProvider>
    </div>
  )
}

export default App