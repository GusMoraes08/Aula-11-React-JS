import React, { useEffect, useState } from "react";

import Home from "./Home.jsx";
import Vitrine from "./Vitrine.jsx";
import SobreLoja from "./SobreLoja.jsx";
import NotFoundLoja from "./NotFoundLoja.jsx";
import MenuLoja from "./MenuLoja.jsx";

import MenuLivro from ".MenuLivro.jsx";
import Livros from "./Livros.jsx";
import Autores from "./Autores.jsx";
import SobreLivro from "./SobreLivro.jsx";
import NotFoundLivro from "./NotFoundLivro.jsx";

import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
    const [pessoa, setPessoa] = useState([])
    const pessoa1 = React.useState("")

    function cadastroPessoa(evento) {
        evento.preventDefault();
        
        setPessoa(() => [
            ...pessoa,
            evento.target.nome.value
        ]);
    }

    // useEffect(() => {
    //     console.log(pessoa);  
    // }, [pessoa]);

    function adicionaPessoa(evento) {
        evento.preventDefault();
        
        setPessoa1(() => evento.target.value)
        
    }

    useEffect(() => {
        console.log(pessoa1);
    }, [pessoa1])
    return (
        <>
            <div className="cadastro-pessoa">
                <form onSubmit={cadastroPessoa}>
                    <label htmlFor="nome" >Digite seu Nome </ label> <br />
                    <input type="text" id="nome"/> <br /><br />

                    <button type="submit">Cadastrar Pessoa</button>
                </form> <br /><br />

                <label htmlFor="nome">Digite seu nome PESSOA</label>
                <input type="text" id="nome" value={pessoa1} onChange={adicionaPessoa}/>
            </div>
            <BrowserRouter>

            <MenuLoja />

            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/vitrine" element={<Vitrine />} />
              <Route path="/sobreloja" element={<SobreLoja />} />

              {/* rota 404 */}
              <Route path="*" element={<NotFoundLoja />} />
            </Routes>
            </BrowserRouter>

            <BrowserRouter>

            <MenuLivro />

            <Routes>
              <Route path="/" element={<Livros />} />
              <Route path="/autores" element={<Autores />} />
              <Route path="/sobreLivro" element={<SobreLivro />} />

              {/* Página 404 */}
              <Route path="*" element={<NotFoundLivro />} />
            </Routes>

            </BrowserRouter>
        </>
    )
}

export default App