import React, { createContext, use, useContext, useState } from "react";

const CounterContext = createContext<CounterContextValue | null>(null)

interface CounterProviderProps {
    children: React.ReactNode
}

interface CounterContextValue {
    value: number
    setCounter: (num: number) => void
}


export const useCounter = () => {
    return useContext(CounterContext);
}

export const CounterProvider: React.FC<CounterProviderProps> = (props) => {
    const [count, setCounter] = useState<number>(100);
    return (

        <CounterContext.Provider value={{
            value: count,
            setCounter
        }}>
            {props.children}
        </CounterContext.Provider>
    )
}