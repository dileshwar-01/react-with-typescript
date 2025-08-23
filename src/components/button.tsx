import React from 'react'
import { useCounter } from '../provider/Counter';

interface myProps {
    text: String | number
    onClick?: () => void;
}

const Button: React.FC<myProps> = (props) => {

    const context = useCounter();
    return (
        <>
            <button onClick={(e) => context?.setCounter(context?.value + 1)} >{context?.value}</button>
        </>


    )
}

export default Button
