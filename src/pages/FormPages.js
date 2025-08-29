import { useState } from "react"

function FormPages ({data, setData}){
    const [form, setForm] = useState ({nom:"", prenom:"", age:"", email:""})

    const handleChange = (e) => {
        setForm ({...form, [e.target.name]: e.target.value})
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        if (!form.nom) return alert('Veuillez entrer un nom')
        if (!form.prenom) return alert('Veuillez entrer un prenom')
        if (!form.age) return alert('Veuillez entrer un age')
        if (!form.email) return alert('Veuillez entrer un email')
        setData ([...data, {id:Date.now(), ...form}])
        setForm ({nom:"", prenom:"", age:"", email:""})
    } 
    return (
        <div className="container">
            <h2 className="text-center">Ajouter un enregistrement</h2>

            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label className="form-label" htmlFor="nom">Nom</label>
                    <input type="text" className="form-control" name="nom" value={form.nom} onChange={handleChange} placeholder="Entrez un nom"/>
                </div>
                <div className="mb-3">
                    <label className="form-label" htmlFor="prenom">Prenom</label>
                    <input type="text" className="form-control" name="prenom" value={form.prenom} onChange={handleChange} placeholder="Entrez un prenom"/>
                </div>
                <div className="mb-3">
                    <label className="form-label" htmlFor="age">Age</label>
                    <input type="number" className="form-control" name="age" value={form.age} onChange={handleChange} placeholder="Entrez un age"/>
                </div>
                <div className="mb-3">
                    <label className="form-label" htmlFor="email">Email</label>
                    <input type="email" className="form-control" name="email" value={form.email} onChange={handleChange} placeholder="Entrez un email"/>
                </div>
                <button type="submit" className="btn btn-primary">Ajouter</button>
            </form>
        </div>
    )
}

export default FormPages