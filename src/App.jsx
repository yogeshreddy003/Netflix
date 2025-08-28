import './App.css'
import { Routes, Route } from 'react-router-dom'
import NotFound from './componentsOfMirror/NotFoundPageSection/NotFound'
import Account from './componentsOfMirror/AccountsSection/Account'
import ProtectedRoute from './componentsOfMirror/ProtectedRoute'
import Login from './componentsOfMirror/LoginPageSection/Login'
import Home from './componentsOfMirror/HomePageSection/Home'
import ContactUs from './componentsOfMirror/ContactUsSection/ContactUs'
import Popular from './componentsOfMirror/PopularPageSection/Popular'
import MovieDetails from './componentsOfMirror/MoviedetailsSection/MovieDetails'
import SearchPage from './componentsOfMirror/SearchPageSection/SearchPage'
function App() {
 

  return (
   <>
   <Routes>
    <Route path="/" element={<Login />} />
    <Route path = "/search" element={<ProtectedRoute><SearchPage></SearchPage></ProtectedRoute>}></Route>
    <Route path="/popular" element={<ProtectedRoute><Popular></Popular></ProtectedRoute>}></Route>
    <Route path='*' element={<ProtectedRoute><NotFound></NotFound></ProtectedRoute>}></Route>
    <Route path = "/moviedetails/:id" element = {<ProtectedRoute><MovieDetails></MovieDetails></ProtectedRoute>}></Route>
    <Route path="/contact-us" element = {<ProtectedRoute><ContactUs /></ProtectedRoute>}></Route>
    <Route path="/home" element={<ProtectedRoute><Home></Home></ProtectedRoute>} ></Route>
    <Route path = '/accounts' element = {<ProtectedRoute><Account></Account></ProtectedRoute>}></Route>
   </Routes>
   </>
  )
}

export default App
