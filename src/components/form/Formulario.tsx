import { useRef, type FormEvent } from "react";

const Formulario = () => {
    const inputRef = useRef<HTMLInputElement>(null);

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        console.log(e, 'Procesado');
        console.log(inputRef.current?.value);
    }

    return (
        <>
            <form onSubmit={handleSubmit}>
                <h1>Formulario</h1>
                <input
                    type="text"
                    ref={inputRef}
                    name="username"
                />
                <button type="submit">Enviar</button>
            </form>
        </>
    )
}

export default Formulario