import React from 'react'
import './App.css'
import { Route, Routes, useLocation } from 'react-router-dom'
import DashBoard from './Pages/DashBoard'
import Explore from './Pages/Explore'

import MenuBar from './Components/MenuBar'
import History from './Pages/History'
import UserManage from './Pages/UserManage'
import Itemmanage from './Pages/Itemmanage'
import CategoryManage from './Pages/CategoryManage'
import { Toaster } from 'react-hot-toast'
import Login from './Pages/Login'

function App() {
  const location = useLocation();
  return (
    <div>
      {location.pathname !== "/login" && <MenuBar />}
      <div className="pt-20" >
        <Toaster />
        <Routes>
          <Route path='/dashboard' element={<DashBoard />} />
          <Route path='/explore' element={<Explore />} />
          <Route path='/manageuser' element={<UserManage />} />
          <Route path='/manageitem' element={<Itemmanage />} />
          <Route path='/managecategory' element={<CategoryManage />} />
          <Route path='/history' element={<History />} />
          <Route path='/login' element={<Login />} />
          <Route path='/' element={<DashBoard />} />
        </Routes>
      </div>

    </div >

  )
}

export default App
