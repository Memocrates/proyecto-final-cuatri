import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {

  return (
    <>
<nav className="menu">
    <a href="inicio">Inicio</a>
    <a href="productos">Productos</a>
    <a href="soporte">Soporte</a>
    

    <h1 className="titulo">Tattoo -------</h1>

</nav>
<nav className="catalogo">
<p>Tatoo</p>
<p>Pircing</p>
<p>Farmacia</p>
<p>Maquinas</p>
<p>Impresoras</p>                                              
</nav>

</>
  )
}

export default App
