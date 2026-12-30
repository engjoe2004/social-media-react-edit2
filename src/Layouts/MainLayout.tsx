import Navbar from '../Components/Navbar'
import { Outlet } from 'react-router-dom'

export default function MainLayout() {
  return (
    <>
     <Navbar/>
   <div className='container mx-auto'>
    
    
    <Outlet/>
   </div>
    </>
  )
}
