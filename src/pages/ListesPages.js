import { useState } from "react"

function ListesPages ({data, setData}) {

    const [editId, setEditId] = useState(null)
    const [form, setForm] = useState ({nom:"", prenom:"", age:"", email:"", filiere:"", specialite:""})

    const handleChange = (e) => {
        setForm ({...form, [e.target.name]: e.target.value})
    }

    
    const handleUpdate = () => {
        setData(data.map(item =>
            item.id === editId ? { ...item, ...form } : item
        ));
        setEditId(null);
        setForm({nom:"", prenom:"", age:"", email:"", filiere:"", specialite:""});
    }

    const handleEdit = (id) => {
        const item = data.find((item) => item.id === id)
        setForm ({nom:item.nom, prenom:item.prenom, age:item.age, email:item.email, filiere:item.filiere, specialite:item.specialite})
        setEditId (id)
    }

    const handleCancel = () => {
        setEditId (null)
        setForm ({nom:"", prenom:"", age:"", email:"", filiere:"", specialite:""})
    }

    const handleDelete = (id) => {
        setData (data.filter((item) => item.id !== id))
    }



        return (
        <div className="container vstack gap-2 my-5">
            <h2 className="text-center">La Liste des Enregistrements</h2>

            <table className="table table-striped table-bordered">
                <thead className="table-dark">
                    <tr>
                        <th>Id</th>
                        <th>Nom</th>
                        <th>Prenom</th>
                        <th>Age</th>
                        <th>Email</th>
                        <th>Filiere</th>
                        <th>Specialite</th>
                        <th style={{ width: "200px" }}>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {data.map((item) =>
                        editId === item.id ? (
                            <tr key={item.id}>
                                <td>{item.id}</td>

                                <td>
                                    <input type="text" name="nom" value={form.nom} onChange={handleChange} className="form-control"/>
                                </td>

                                <td>
                                    <input type="text" name="prenom" value={form.prenom} onChange={handleChange} className="form-control"/>
                                </td>

                                <td>
                                    <input type="number" name="age" value={form.age} onChange={handleChange} className="form-control"/>
                                </td>

                                <td>
                                    <input type="email" name="email" value={form.email} onChange={handleChange} className="form-control"/>
                                </td>

                                <td>
                                    <select name="filiere" value={form.filiere} onChange={handleChange} className="form-select">
                                        <option value={""}>Selectionnez une filiere</option>
                                        <option value={"IRT"}>IRT</option>
                                        <option value={"Gestion"}>Gestion</option>
                                    </select>
                                </td>

                                <div className="mb-3">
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


                                <td style={{ width: "200px" }} className="d-flex gap-2">
                                    <button type="submit" className="btn btn-success btn-sm me-2" onClick={handleUpdate}>Enregistrer</button>

                                    <button type="button" className="btn btn-danger btn-sm" onClick={handleCancel}>Annuler</button>
                                </td>
                            </tr>
                        ) : (
                            <tr key={item.id}>
                                <td>{item.id}</td>
                                <td>{item.nom}</td>
                                <td>{item.prenom}</td>
                                <td>{item.age}</td>
                                <td>{item.email}</td>
                                <td>{item.filiere}</td>
                                <td>{item.specialite}</td>
                                <td>
                                    <button type="button" className="btn btn-warning btn-sm me-2" onClick={() => handleEdit(item.id)}>Modifier</button>
                                    <button type="button" className="btn btn-danger btn-sm" onClick={() => handleDelete(item.id)}>Supprimer</button>
                                </td>
                            </tr>
                        )
                    )}
                </tbody>

            </table>
        </div>
    )
}

export default ListesPages