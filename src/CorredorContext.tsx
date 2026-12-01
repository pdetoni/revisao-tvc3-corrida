import { createContext, useReducer, useState, type ReactNode } from "react";
import type { AcaoCorredor, CorredorType } from "./types";
import React from "react";
import corredorReducer from "./corredorReducer";

// Lista inicial vazia de corredores
export const data: CorredorType[] = []

// Tipo dos dados compartilhados pelo Contexto com os componentes filhos
type CorredorContextType = {
    corredores: CorredorType[],
    dispacher: React.Dispatch<AcaoCorredor>,
    corrida: boolean,
    setCorrida: React.Dispatch<React.SetStateAction<boolean>>
}

// Contexto global da corrida
export const CorredorContext = createContext<CorredorContextType>(null)

type CorredorProviderProps = {
    children: ReactNode;
}

// Provider que centraliza o useReducer (corredores) e o useState (status da corrida)
export default function CorredorProvider({ children }: CorredorProviderProps) {

    const [corredores, dispacher] = useReducer(corredorReducer, data);
    const [corrida, setCorrida] = useState<boolean>(false);

    return (
        <CorredorContext value={{ corredores, dispacher, corrida, setCorrida }}>
            {children}
        </CorredorContext>
    )
}