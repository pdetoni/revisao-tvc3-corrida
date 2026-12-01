import type { AcaoCorredor, CorredorType } from "./types";

// Reducer responsável por gerenciar o estado da lista de corredores de forma imutável
export default function corredorReducer(state: CorredorType[], acao: AcaoCorredor) {

    switch (acao.action) {

        // Adiciona um novo corredor ao final da lista com progresso inicial 0
        case ("adicionar"):
            const prevCorredores = [...state]
            return (
                [...prevCorredores, {
                    id: String(Date.now()),
                    nome: acao.corredor.nome,
                    progresso: 0,
                    velocidade: acao.corredor.velocidade
                }])

        // Avança todos os corredores somando suas respectivas velocidades (limitado a 100)
        case ("avancar"):
            return state.map(s => {
                {
                    return {
                        ...s,
                        progresso: Math.min(100, s.progresso + s.velocidade)
                    }
                }

            });

        // Zera o progresso de todos os corredores para iniciar uma nova corrida
        case ("reiniciar"):
            return state.map(s => { return { ...s, progresso: 0 } });

        // Remove um corredor específico filtrando pelo id
        case ("remover"):
            return state.filter(s => s.id !== acao.id);

    }

}