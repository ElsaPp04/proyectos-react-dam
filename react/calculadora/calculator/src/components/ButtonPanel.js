import React, { Component } from 'react';
import Button from './Button';

class ButtonPanel extends Component {

    render() {
        const { onButtonClick } = this.props;
        
        return (
            <div className="button-panel">
                {/* Fila 1 */}
                <div className="button-row">
                    <Button label="AC" type="function" onClick={onButtonClick} />
                    <Button label="+/-" type="function" onClick={onButtonClick} />
                    <Button label="%" type="function" onClick={onButtonClick} />
                    <Button label="÷" type="operator" onClick={onButtonClick} />
                </div>
                {/* Fila 2 */}
                <div className="button-row">
                    <Button label="7" type="number" onClick={onButtonClick} />
                    <Button label="8" type="number" onClick={onButtonClick} />
                    <Button label="9" type="number" onClick={onButtonClick} />
                    <Button label="×" type="operator" onClick={onButtonClick} />
                </div>
                {/* Fila 3 */}
                <div className="button-row">
                    <Button label="4" type="number" onClick={onButtonClick} />
                    <Button label="5" type="number" onClick={onButtonClick} />
                    <Button label="6" type="number" onClick={onButtonClick} />
                    <Button label="-" type="operator" onClick={onButtonClick} />
                </div>
                {/* Fila 4 */}
                <div className="button-row">
                    <Button label="1" type="number" onClick={onButtonClick} />
                    <Button label="2" type="number" onClick={onButtonClick} />
                    <Button label="3" type="number" onClick={onButtonClick} />
                    <Button label="+" type="operator" onClick={onButtonClick} />
                </div>
                {/* Fila 5 */}
                <div className="button-row">
                    <Button label="0" type="number zero" onClick={onButtonClick} />
                    <Button label="." type="number" onClick={onButtonClick} />
                    <Button label="=" type="operator" onClick={onButtonClick} />
                </div>
            </div>
        );
    }
}

export default ButtonPanel;