import '../counterApp.css';

function ContadorHooks({ num, incrementar, decrementar, resetear }) {
    return (
        <div className="container-counter">
            <div className="counter">{num}</div>
            <h1>Contador con Hooks</h1>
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

export default ContadorHooks;