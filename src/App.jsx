import React from 'react'
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap/dist/js/bootstrap.bundle.min.js"
import 'bootstrap-icons/font/bootstrap-icons.css';
import Header from './components/Header'
import Layout from './components/Layout'
import Layout2 from './components/Layout2'
import { Route, Routes } from 'react-router-dom'
import Cour from './components/routes/Cour'
import Place from './components/routes/Place'
import Register from './components/routes/Register'
import Cont from './components/routes/Cont'
import Other from './components/routes/Other'
import Courses from './components/Courses'
import Insights from './components/Insights'
import Work from './components/Work';
import Outcomes from './components/Outcomes';
import Transformed from './components/Transformed';
import Questions from './components/Questions';
import CartPage from './components/routes/CartPage';
import Footer from './components/Footer';
import Login from './components/Login';
import Corpor from './components/routes/Corpor';

function App() {
  return (
    <div>
      <Header/>
      <Routes>
        <Route path='/' element={<>
        <Layout/>
      <Layout2/>
      <Courses/>
      <Insights/>
      <Work/>
      <Outcomes/>
      <Transformed/>
      <Questions/>
      <Footer/>
        </>}></Route>
        <Route path='/cour' element={<Cour/>}></Route>
        <Route path='/place' element={<Place/>}></Route>
        <Route path='/corporate' element={<Corpor/>}></Route>
        <Route path='/register' element={<Register/>}></Route>
        <Route path='/cont' element={<Cont/>}></Route>
        <Route path='/other' element={<Other/>}></Route>
        <Route path='/cart' element={<CartPage/>}></Route>
        <Route path='/login' element={<Login/>}></Route>
      </Routes>
    </div>
  )
}

export default App
