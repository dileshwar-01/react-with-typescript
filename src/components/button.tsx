import React from 'react'

interface myProps{
    text:String | number
    onClick ?: ()=>void;
}

const Button:React.FC <myProps> = (props) => {
    const {text, onClick} = props;
  return (
    // <button onClick={props.onClick} >{props.text}</button>
     <button onClick={onClick} >{text}</button>
    
  )
}

export default Button
