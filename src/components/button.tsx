import { useState } from 'react'

interface myProps {
    text: String | number
    onClick?: () => void;
}

const Button: React.FC<myProps> = (props) => {
    const { text, onClick } = props;
    const [value, setValue] = useState(1)
    const [char, setChar] = useState<String>('a');
    interface Book{
        name: String
        author: String
        price:Number
    }
    const [bookV, setBookV] = useState<Book>({
        name:"Golden Hours",
        author:"D",
        price:150
    })
    return (
        // <button onClick={props.onClick} >{props.text}</button>
        <>
            <div>
                <h1>COUNTER</h1>
                <button onClick={() => setValue(value + 1)}>+</button>
                <button>{value}</button>
                <button onClick={() => setValue(value - 1)}>-</button>
            </div>
            <div>
                <button onClick={() => setChar('b')}>{char}</button>
            </div>

            <h3>Name {bookV.name} ,by {bookV.author} ,price {String(bookV.price)} </h3>

        </>


    )
}

export default Button
