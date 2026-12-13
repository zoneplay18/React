import Button from "./Button"


function Evento() {

    function meuEvento() {
        console.log(`Ativando meu primeiro evento`)
    }

 function meuSegundoEvento() {
        console.log(`Ativando meu segundo evento`)
    }

    return (
        <div>
            <p>Clique para disparar um eevnto:</p>
            <Button event={meuEvento} text="Primeiro Evento" />
            <Button event={meuSegundoEvento} text="Segundo Evento" />

        </div>
    )
}

export default Evento