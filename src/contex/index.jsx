import { createContext, useState } from "react";

export const GlobalContext = createContext(null);

const GlobalState = ({children})=> {
    const [them, setThem] = useState('light')
    return <GlobalContext.Provider value={{them ,setThem}} > {children} </GlobalContext.Provider>
}

export default GlobalState;