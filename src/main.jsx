import { StrictMode } from 'react'
import React from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Home from "./components/Home.jsx"
import Contact from './components/ContacUs.jsx'
import Footer from './components/footer.jsx'
import About from './components/AboutUs.jsx'
import Header from './components/header.jsx'
import Github,{getgithub} from './Github.jsx'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import User from './User.jsx'

let router=createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<App/>}>
      <Route path='' element={<Home/>} />
      <Route path='AboutUs' element={<About/>} />
      <Route path='ContactUs' element={<Contact/>} />
      <Route path='Product/:id' element={<User/>} />
      <Route 
      loader={getgithub}
      path='Github' element={<Github/>} />
    </Route>
  )
)

// let router=createBrowserRouter([

//   {
//     path:"/",
//     element:<App/>,
//     children:[
//       {
//         path:"",
//         element:<Home/>
//       },
//       {
//         path:"Aboutus",
//         element:<About/>
//       },
//       {
//         path:"ContactUs",
//         element:<Contact/>
//       }

//     ]
//   }
// ])


// let router=createBrowserRouter([
//   {
//     path:"/",
//     element:<div>
//         <Header/>
//         <Home/>
//         <Footer/>
//     </div>
//   },
//   {
//     path:"/AboutUs",
//     element:<div>
//         <Header/>
//         <About/>
//         <Footer/>
//     </div>
//   },
//   {
//     path:"/ContactUs",
//     element:<div>
//         <Header/>
//         <Contact/>
//         <Footer/>
//     </div>
//   },
  
// ])

createRoot(document.getElementById('root')).render(
  
   <RouterProvider router={router}/>

  
)
