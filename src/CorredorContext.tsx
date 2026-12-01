import { createContext, useReducer, useState, type ReactNode } from "react";
import type { AcaoCorredor, CorredorType } from "./types";
import React from "react";
import corredorReducer from "./corredorReducer";

export const data: CorredorType[] = []

type CorredorContextType = {
    corredores: CorredorType[],
    dispacher: React.Dispatch<AcaoCorredor>,
    corrida: boolean,
    setCorrida: React.Dispatch<React.SetStateAction<boolean>>
}

export const CorredorContext = createContext<CorredorContextType>(null)

type CorredorProviderProps = {
    children: ReactNode;
}

export default function CorredorProvider({ children }: CorredorProviderProps) {

    const [corredores, dispacher] = useReducer(corredorReducer, data);
    const [corrida, setCorrida] = useState<boolean>(false);

    return (
        <CorredorContext value={{ corredores, dispacher, corrida, setCorrida }}>
            {children}
        </CorredorContext>
    )
}