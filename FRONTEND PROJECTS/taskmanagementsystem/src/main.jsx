
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, createRoutesFromElements,Route, RouterProvider } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Register from './pages/Register.jsx'
import Login from './pages/Login.jsx'
import DashboardLayout from './layouts/DashboardLayout.jsx'
import IntroLayout from './layouts/IntroLayout.jsx'
import Dashboard from './pages/Dashboard.jsx'
import AuthProvider from './context/AuthProvider.jsx'
import TaskPage from './pages/TaskPage.jsx'
import CreateTask from './components/CreateTask.jsx'


const router = createBrowserRouter(
  createRoutesFromElements(
   <Route path='/' element = {<App/>}>
     <Route  path='/' element = {<IntroLayout/>}>
      <Route index element ={<Home/>}/>
      <Route path= "/register" element = {<Register/>}/>
      <Route path= "/login" element = {<Login/>}/>
     
    </Route>
    <Route path='/dashboard' element= {<DashboardLayout/>}>
      <Route index element = {<Dashboard/>}/>
      <Route path='tasks' element= {<TaskPage/>}/>
      <Route path='create' element= {<CreateTask/>}/>
    <Route/>

    </Route>
   </Route>
  )
)

createRoot(document.getElementById('root')).render(
 <AuthProvider>
   <RouterProvider router={router}></RouterProvider>
 </AuthProvider>
)
