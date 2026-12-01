import { useContext, useRef } from "react"
import { CorredorContext } from "./CorredorContext";

// Formulário para cadastrar novos corredores usando useRef e Context
export default function () {

    // Referências diretas aos inputs do DOM (sem precisar de useState para cada tecla)
    const refNome = useRef(null);
    const refVelocidade = useRef(null);

    const context = useContext(CorredorContext);

    function handleClick() {

        const valorNome = refNome.current?.value.trim() ?? "";
        const velocidade = Number(refVelocidade.current.value);

        // Se o nome estiver vazio, foca no input e não adiciona
        if (valorNome === "") {
            refNome.current.focus()
            return
        }

        // Dispara a ação para adicionar o corredor no reducer global
        context.dispacher({ action: "adicionar", corredor: { id: "", nome: valorNome, progresso: 0, velocidade: velocidade } })

        // Limpa o campo de nome após o envio
        refNome.current.value = "";
    }

    return (
        <>
            <input type="text" ref={refNome} />
            <input type="text" ref={refVelocidade} />
            <button onClick={() => handleClick()}>Enviar</button>
            <h1>{context.corrida}</h1>
            {console.log(context.corredores)}
        </>
    )
}