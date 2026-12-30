import React, { createContext, useState, type SetStateAction } from 'react'

type CounterContextType = {
  counter : number,
  setCounter : React.Dispatch<SetStateAction<number>>
}
export const CounterContext = createContext<CounterContextType | null>(null)

export default function CounterContextProvider({children}:{children:React.ReactElement}) {
   
    const [counter, setCounter] = useState(0)
  return <CounterContext.Provider value={{counter,setCounter}}>
    {children}
  </CounterContext.Provider>
}
