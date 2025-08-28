import { useRef, type FormEvent } from 'react'

function Formulario1() {
    const formRef = useRef(null);

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        console.log(e, 'Procesando');

        if(!formRef.current) return;
        const formData = new FormData(formRef.current);
        const username = formData.get('username');
        const color = formData.get('color');
        const acept = !!formData.get('acept');

        console.log({username,color,acept});
    }

    return (
        <>
            <form onSubmit={handleSubmit} ref={formRef}>
                <h1>Formulario</h1>
                <input
                    type="text"
                    name="username"
                    placeholder='Username'
                />
                <br />

                <select name="color" defaultValue="">
                    <option value="" disabled>Seleccione un color</option>
                    <option value="red">Red</option>
                    <option value="blue">Blue</option>
                    <option value="green">Green</option>
                </select>
                <br />

                <label>
                    <input type="checkbox" name="acept" />
                    Acepta las condiciones
                </label>
                <button type="submit">Enviar</button>
            </form>
        </>
    )
}

export default Formulario1