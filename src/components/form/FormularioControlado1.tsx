import { useState, type FormEvent } from "react"

function FormularioControlado1() {
    const [username, setUsername] = useState('');
    const [color, setColor] = useState('');
    const [acept, setAcept] = useState(false);

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        const datos = {username,color,acept};
        console.log(datos);
    }

    return (
        <>
            <form onSubmit={handleSubmit}>
                <h1>Formulario Controlado</h1>
                <input
                    type="text" 
                    placeholder='Username'
                    value={username}
                    onChange={e=>setUsername(e.target.value)}
                />
                <br />

                <select value={color} onChange={e=>setColor(e.target.value)}>
                    <option value="" disabled>Seleccione un color</option>
                    <option value="red">Red</option>
                    <option value="blue">Blue</option>
                    <option value="green">Green</option>
                </select>
                <br />

                <label>
                    <input type="checkbox" checked={acept} onChange={e=>setAcept(e.target.checked)} />
                    Acepta las condiciones
                </label>
                <button type="submit">Enviar</button>
            </form>
        </>
    )
}

export default FormularioControlado1