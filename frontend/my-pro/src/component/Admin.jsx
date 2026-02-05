import React from 'react'
import { Route, Routes } from 'react-router-dom'
import AdminHandler from './AdminHandler'
import UserDetails from './UserDetails';
import UpdateUser from './UpdateUser';


function Admin() {
  return (
    <div>
        
        <Routes>
            <Route path='/' element={<AdminHandler/>}/>
            <Route path='/user-details/:id' element={<UserDetails/>}/>
            <Route path='/update-user/:id' element={<UpdateUser/>}/>
        </Routes>
    </div>
  )
}

export default Admin