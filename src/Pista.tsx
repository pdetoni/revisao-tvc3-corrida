import { useContext, useEffect, useState } from "react";
import { CorredorContext } from "./CorredorContext";

// Componente da pista: controla a animação da corrida, os botões e o vencedor
export default function Pista() {

    const [ganhador, setGanhador] = useState<string | null>(null);

    const context = useContext(CorredorContext);

    // Efeito da animação: roda um loop com requestAnimationFrame enquanto a corrida estiver ativa
    useEffect(() => {
        if (!context.corrida) return;

        function animar() {
            context.dispacher({ action: "avancar" })

            // Atualiza o ID do frame para que o cleanup consiga cancelar o loop ao pausar
            frame = requestAnimationFrame(animar);
        }


        let frame = requestAnimationFrame(animar)

        // Função de limpeza (cleanup): cancela a animação ao pausar ou desmontar
        return () => cancelAnimationFrame(frame)
    }, [context.corrida]
    )

    // Efeito de chegada: observa a lista de corredores e para a corrida quando alguém atinge 100%
    useEffect(() => {

        const vencedor = context.corredores.find(p => p.progresso >= 100);

        if (vencedor) {
            context.setCorrida(false);
            setGanhador(vencedor.nome);
        }

    }, [context.corredores])




    return (
        <>
            <button onClick={() => context.setCorrida(true)}>Iniciar</button>
            <button onClick={() => context.setCorrida(false)}>Pausar</button>
            <button onClick={() => { context.setCorrida(false); context.dispacher({ action: "reiniciar" }); setGanhador(null) }}>Reiniciar</button>
            {context.corredores.map(c => (
                <progress value={c.progresso} max={100} key={c.id}>{c.nome}</progress>
            ))}
            <h1>Vencedor: {ganhador}</h1>
        </>
    )
}