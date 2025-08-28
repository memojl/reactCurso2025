//import React from 'react';
import './App.css';
import BtnContador from './components/button/BtnContador';
import { Button } from './components/button/button';
//import ListProducts from './components/list-products/ListProducts';
//import Formulario from './components/form/Formulario';
//import Formulario1 from './components/form/Formulario1';
//import FormularioControlado from './components/form/FormularioControlado';
import FormularioControlado1 from './components/form/FormularioControlado1';

const App = () => {
  const user = {
    username: "Guillermo",
    email: "memojl@email.com",
    imageUrl: "https://i.pravatar.cc/150?img=3",
    imageSize: 90,
    isLoggedIn: true
  };

  const { username, email, imageUrl, imageSize, isLoggedIn } = user;


  if (!isLoggedIn) {
    return <p>No ha iniciado sesión</p>
  }

  return (
    <>
      {/*<h1>Hola: {username ? username : 'Anonimo'}</h1>*/}
      {username && <h1>Hola: {username}</h1>}
      <h2>{email}</h2>
      <img
        src={imageUrl}
        alt={`imagen-${username}`}
        width={imageSize}
        style={{
          borderRadius: 50, // border-radius → borderRadius
          backgroundColor: "red", // background-color → backgroundColor
          marginTop: 10, // margin-top → marginTop
        }}
      />

      {/* */}
      <Button /> <BtnContador />
      <br />
      <hr />
      <br />

      {/*
      <Formulario />
      <br />
      <hr />
      <br />
      */}
      
      {/*
      <Formulario1 />
      <br />
      <hr />
      <br /> 
      */}

      <FormularioControlado1 />
      <br />
      <hr />
      <br />

      {/*
      <ListProducts />
      */}
    </>
  )
}

export default App