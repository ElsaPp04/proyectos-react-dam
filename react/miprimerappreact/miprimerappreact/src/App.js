import React, {Component} from 'react';
import logo from './logo.svg';
import './App.css';
import HelloComponent from './components/HelloComponent'
import InputComponent from './components/InputComponent'

class App extends Component{
    constructor(){
        super()
        this.state={
            name:'Elsa'
        }
    }

    changeName=(event)=>{
        console.log("PEPITOS")
        this.setState({
            name: event.target.value
        })
    }
    render(){
        return (
        <div className="App">
            <header className="App-header">
                <img src={logo} className="App-logo" alt="logo" />
                <HelloComponent nombre={this.state.name}></HelloComponent>
                 <h1>Bienvenida</h1>
                <input value={this.state.name} onChange={this.changeName}></input>
                <InputComponent nombre={this.state.name} cambiarNombre={this.changeNombre}></InputComponent>
            </header>
        </div>
        );
    }
}

export default App;
