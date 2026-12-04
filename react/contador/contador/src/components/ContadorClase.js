import { Component } from 'react';
import '../counterApp.css';

class ContadorClase extends Component {
    render() {
        const { num, incrementar, decrementar, resetear } = this.props;

        return (
            <div className="container-counter">
                <div className="counter">{num}</div>
                <h1>Contador con Clase</h1>
                <div className="buttons">
                    <button type="button" className="incButton" onClick={incrementar}>
                        Incrementar
                    </button>
                    <button type="button" className="decButton" onClick={decrementar}>
                        Decrementar
                    </button>
                    <button type="button" className="resetButton" onClick={resetear}>
                        Resetear
                    </button>
                </div>
            </div>
        );
    }
}

export default ContadorClase;