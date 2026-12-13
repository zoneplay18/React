import { useState } from "react"

function Form() {

    function cadastrarUsario(e) {
        e.preventDefault()
        console.log(`Usario ${name} foi cadastrado com a senha: ${password}`)
    }

    const [name, setname] = useState()
    const [password, setpassword] = useState()
 
    return (
        <div>
            <h1>Meu cadastro</h1>
            <form onSubmit={cadastrarUsario}>
                <div>
                    <label htmlFor="name">nome:</label>
                    <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    placeholder="Digite seu nome" 
                    onChange={(e) => setname(e.target.value)}               
                    />
                </div>
                <div>
                    <label htmlFor="password">senha:</label>
                    <input 
                    type="password" 
                    id="password" 
                    name="password" 
                    placeholder="Digite sua senha"
                    onChange={(e) => setpassword(e.target.value)}
                    />
                </div>
                <div>
                    <input type="submit" value="cadastrar"/>
                </div>
            </form>
        </div>
    )

}

export default Form