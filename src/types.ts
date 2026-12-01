// Define a estrutura de dados de cada corredor na pista
export type CorredorType = {
    id: string,
    nome: string,
    progresso: number,   // Porcentagem atual na corrida (0 a 100)
    velocidade: number   // Quanto o corredor avança por frame
}

// Ações aceitas pelo corredorReducer (Discriminated Union)
type Adicionar = {
    action: "adicionar"
    corredor: CorredorType
}

type Avancar = {
    action: "avancar"
}

type Reiniciar = {
    action: "reiniciar"
}

type Remover = {
    action: "remover"
    id: string
}

// Tipo união com todas as ações possíveis do reducer
export type AcaoCorredor = Adicionar | Avancar | Reiniciar | Remover;