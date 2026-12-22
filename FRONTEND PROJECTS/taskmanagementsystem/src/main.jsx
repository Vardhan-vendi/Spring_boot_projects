
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, createRoutesFromElements,Route, RouterProvider } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Register from './pages/Register.jsx'
import Login from './pages/Login.jsx'


const router = createBrowserRouter(
  createRoutesFromElements(
    <Route  path='/' element = {<App/>}>
      <Route index element ={<Home/>}/>
      <Route path= "/register" element = {<Register/>}/>
      <Route path= "/login" element = {<Login/>}/>
    </Route>
  )
)

createRoot(document.getElementById('root')).render(
  <RouterProvider router={router}>

  </RouterProvider>
)
