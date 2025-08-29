import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import FormPages from './pages/FormPages';
import ListesPages from './pages/ListesPages';

function App() {

  const [data, setData] = useState(() => {
     // Charger depuis localStorage au premier rendu
    const saved = localStorage.getItem('data')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    // Sauvegarder dans localStorage à chaque changement
    localStorage.setItem('data', JSON.stringify(data))
  }, [data])
    
  return (
    <Router>
      <nav className="navbar navbar-expand-lg navbar-light bg-light px-3">
          <Link className="navbar-brand" to="/">CRUD App</Link>
          <div className="navbar-nav">
            <Link className="nav-link" to="/">Formulaire</Link>
            <Link className="nav-link" to="/list">Liste</Link>
          </div>
      </nav>

      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<FormPages data={data} setData={setData} />} />
          <Route path="/list" element={<ListesPages data={data} setData={setData} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
