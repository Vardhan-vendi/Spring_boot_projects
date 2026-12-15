
import { createRoot } from 'react-dom/client'

import App from './App.jsx'
import './index.css'
import {Route, RouterProvider,createBrowserRouter,createRoutesFromElements} from 'react-router-dom'
import Dashboard from './pages/Dashboard.jsx';
import CreateShipment from './pages/CreateShipment.jsx';



const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element = {<App/>}>
      <Route path='/dashboard' element= {<Dashboard/>}/>
      <Route path='/create' element= {<CreateShipment/>}/>
    </Route>
  ),
);

createRoot(document.getElementById('root')).render(
  
  <RouterProvider router={router}/>
  
)
