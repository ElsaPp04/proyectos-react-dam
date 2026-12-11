import React, { Component } from 'react';

class Button extends Component {

    handleClick = () => {
        this.props.onClick(this.props.label);
    };

    render() {
        const { label, type } = this.props;
        const className = `button ${type || ''}`;
        return (
            <button className={className} onClick={this.handleClick}>
                {label}
            </button>
        );
    }
}

export default Button;