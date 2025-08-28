import { useState } from "react"

function FormularioControlado() {
    const [username, setUsername] = useState('');

    return (
        <>
            <h1>Formulario Controlado</h1>
            <input
                type="text"
                value={username}
                onChange={(e)=>setUsername(e.target.value)}
            />
            <h1>{username}</h1>
            <br />
        </>
    )
}

export default FormularioControlado