import { useState, type FormEvent } from "react"

function FormularioControlado1() {
    const [username, setUsername] = useState('');
    const [color, setColor] = useState('');
    const [acept, setAcept] = useState(false);

    const [touched, setTouched] = useState({
        username: false,
        color: false,
        acept: false
    });


    //type Filed = "username" | "color" | "acept"
    const handleBlur = (campo: keyof typeof touched) => {
        setTouched((prev) => ({
            ...prev,
            [campo]: true,
        }));
    }

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        setTouched({
            username: true,
            color: true,
            acept: true
        });

        const datos = { username, color, acept };
        console.log(datos);

        if (username.length >= 5 && color && acept === true) {
            alert('Enviando información');
        }
    }

    return (
        <div className="container mx-auto">
            <form onSubmit={handleSubmit}>
                <h1>Formulario Controlado</h1>
                <div className="mb-3">
                    <input
                        type="text"
                        placeholder='Username'
                        value={username}
                        onChange={e => setUsername(e.target.value)}
                        className={`form-control ${touched.username && (username.length >= 5 ? "is-valid" : "is-invalid")}`}
                        onBlur={() => handleBlur('username')}
                    />
                    <div className="invalid-feedback">
                        *El username debe tener mínimo 5 caracteres
                    </div>
                </div>
                <div className="mb-3">
                    <select
                        value={color}
                        onChange={e => setColor(e.target.value)}
                        className={`form-select ${touched.color && (color !== '' ? "is-valid" : "is-invalid")}`}
                        onBlur={() => handleBlur('color')}
                    >
                        <option value="" disabled>Seleccione un color</option>
                        <option value="red">Red</option>
                        <option value="blue">Blue</option>
                        <option value="green">Green</option>
                    </select>
                    <div className="invalid-feedback">
                        *Color obligatorio
                    </div>
                </div>
                <div className="form-check mb-3">
                    <input
                        type="checkbox"
                        checked={acept}
                        onChange={e => setAcept(e.target.checked)}
                        className={`form-check-input ${touched.acept && (acept ? "is-valid" : "is-invalid")}`}
                        onBlur={() => handleBlur('acept')}
                    />
                    <label className="form-checked-label">Acepta las condiciones</label>
                    <div className="invalid-feedback">
                        *Tienes que aceptar los términos
                    </div>
                </div>
                <div className="mb-3">
                    <button type="submit" className="btn btn-primary">Enviar</button>
                </div>
            </form>
        </div>
    )
}

export default FormularioControlado1