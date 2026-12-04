import {Component} from 'react';
import ContadorClase from './components/ContadorClase';

class App extends Component {
    constructor() {
        super();
        this.state = { num: 0 };
    }

    incrementar = () => {
        this.setState(estadoActual => ({
            num: estadoActual.num + 1
        }));
    };

    decrementar = () => {
        this.setState(estadoActual => {
            if (estadoActual.num > 0) {
                return { num: estadoActual.num - 1 };
            }
            return { num: estadoActual.num };
        });
    };

    resetear = () => {
        this.setState({ num: 0 });
    };

    render() {
        return (
            <ContadorClase
                num={this.state.num}
                incrementar={this.incrementar}
                decrementar={this.decrementar}
                resetear={this.resetear}
            />
        );
    }
}

export default App;