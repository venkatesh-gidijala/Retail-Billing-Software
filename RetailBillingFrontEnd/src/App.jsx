import React from 'react'
import './App.css'
import { Route, Routes, useLocation, Navigate } from 'react-router-dom'
import DashBoard from './Pages/DashBoard'
import Explore from './Pages/Explore'

import MenuBar from './Components/MenuBar'
import History from './Pages/History'
import UserManage from './Pages/UserManage'
import Itemmanage from './Pages/Itemmanage'
import CategoryManage from './Pages/CategoryManage'
import { Toaster } from 'react-hot-toast'
import Login from './Pages/Login'
import { categoryState } from './Context/Appcontext'
import NotFound from './Pages/NoteFound'

function App() {
  const location = useLocation();
  const { Auth } = categoryState();
  const LoginRoute = ({ element }) => {
    if (Auth.token) {
      return <Navigate to='/dashboard' replace />
    }
    return element;
  }
  const ProtectRoute = ({ element, allowedroles }) => {
    if (!Auth.token) {
      return <Navigate to='/login' replace />
    }
    if (allowedroles && !allowedroles.includes(Auth.role)) {
      return <Navigate to='/dashboard' replace />
    }
    return element;
  }
  return (
    <div>
      {location.pathname !== "/login" && <MenuBar />}
      <div className="pt-20" >
        <Toaster />
        <Routes>
          <Route path='/dashboard' element={<DashBoard />} />
          <Route path='/explore' element={<Explore />} />

          <Route path='/manageuser' element={<ProtectRoute element={<UserManage />} allowedroles={['ROLE_ADMIN']} />} />
          <Route path='/manageitem' element={<ProtectRoute element={<Itemmanage />} allowedroles={['ROLE_ADMIN']} />} />
          <Route path='/managecategory' element={<ProtectRoute element={<CategoryManage />} allowedroles={['ROLE_ADMIN']} />} />

          <Route path='/history' element={<History />} />
          <Route path='/login' element={<LoginRoute element={<Login />} />} />
          <Route path='/' element={<DashBoard />} />
          <Route path='*' element={<NotFound />} />
        </Routes>
      </div>

    </div >

  )
}

export default App
