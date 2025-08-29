import { useState } from "react"

function FormPages ({data, setData}){
    const [form, setForm] = useState ({nom:"", prenom:"", age:"", email:"", filiere:"", specialite:""})

    const handleChange = (e) => {
        setForm ({...form, [e.target.name]: e.target.value})
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        if (!form.nom) return alert('Veuillez entrer un nom')
        if (!form.prenom) return alert('Veuillez entrer un prenom')
        if (!form.age) return alert('Veuillez entrer un age')
        if (!form.email) return alert('Veuillez entrer un email')
        if (!form.filiere) return alert('Veuillez selectionner une filiere')
        if (!form.specialite) return alert('Veuillez selectionner une specialite')
        setData ([...data, {id:Date.now(), ...form}])
        setForm ({nom:"", prenom:"", age:"", email:"", filiere:"", specialite:""})
    } 
    return (
        <div className="container vstack gap-2 my-5">
            <h2 className="text-center">Ajouter un enregistrement</h2>

            <form onSubmit={handleSubmit} className="row w-50 mx-auto g-2">
                <div className="col">
                    <label className="form-label" htmlFor="nom">Nom</label>
                    <input type="text" className="form-control" name="nom" value={form.nom} onChange={handleChange} placeholder="Entrez un nom"/>
                </div>
                <div className="col">
                    <label className="form-label" htmlFor="prenom">Prenom</label>
                    <input type="text" className="form-control" name="prenom" value={form.prenom} onChange={handleChange} placeholder="Entrez un prenom"/>
                </div>
                <div className="col">
                    <label className="form-label" htmlFor="age">Age</label>
                    <input type="number" className="form-control" name="age" value={form.age} onChange={handleChange} placeholder="Entrez un age"/>
                </div>
                <div className="col">
                    <label className="form-label" htmlFor="email">Email</label>
                    <input type="email" className="form-control" name="email" value={form.email} onChange={handleChange} placeholder="Entrez un email"/>
                </div>
                <div className="col">
                    <select className="form-select" name="filiere" value={form.filiere} onChange={handleChange}>
                        <option value={""}>Selectionnée une filiere</option>
                        <option value={"IRT"}>IRT</option>
                        <option value={"Gestion"}>Gestion</option>
                    </select>
                </div>
                {form.filiere && 
                    <div className="col">
                        <select className="form-select" name="specialite" value={form.specialite} onChange={handleChange}>
                            <option value={""}>Selectionnez une specialite</option>
                            <option value={"AL"}>AL</option>
                            <option value={"SRC"}>SRC</option>
                            <option value={"SI"}>SI</option>
                            <option value={"Management"}>Management</option>
                            <option value={"Marketing"}>Marketing</option>
                            <option value={"Logistique"}>Logistique</option>
                            <option value={"Droit"}>Droit</option>
                            <option value={"Gestion"}>Gestion</option>
                        </select>
                    </div>
                }
                <button type="submit" className="btn btn-primary w-100 mt-2">Ajouter</button>
            </form>
        </div>
    )
}

export default FormPages