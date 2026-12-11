import React from 'react';
import logo from './logo.svg';
import './App.css';
import HelloComponent from './components/HelloComponent'

function AntiguaAppJS() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <h1>Hola</h1>
        <HelloComponent></HelloComponent>
      </header>
    </div>
  );
}

export default App;
