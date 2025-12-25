// import logo from './logo.svg';
import { useEffect, useState } from 'react';
import { Header } from './components';
import { Cart, Home } from './pages';
import { Route, Routes } from 'react-router-dom';
import axios from 'axios';
import React from 'react';
import { store } from './redux/store';
import { connect, useDispatch, useSelector } from 'react-redux';

function App({ }) {


  return (
    <div className="App">
      <div className="wrapper">
        <Header />
        <div className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cart" element={<Cart />} />
          </Routes>
        </div>
      </div>
    </div>
  )


}
export default App
