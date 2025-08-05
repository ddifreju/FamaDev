import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import Footer from './components/footer/Footer';
import Navbar from './components/navbar/Navbar';
import Home from './pages/home/Home';
import ListaCategorias from './components/categoria/listarCategorias/ListaCategorias';
import FormCategoria from './components/categoria/formCategorias/FormCategoria';
import DeletarCategoria from './components/categoria/deletarCategorias/DeletarCategorias';
import ListaProdutos from './components/produto/listaProdutos/ListaProdutos';
import FormProduto from './components/produto/formProduto/FormProduto';
import DeletarProduto from './components/produto/deletarProduto/DeletarProduto';

/*oi*/
function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <div className="min-h-[80vh]">
         
          <Routes>
           
            <Route path="/home" element={<Home />} />
            <Route path="/categorias" element={<ListaCategorias />} />
            <Route path="/cadastrarCategoria" element={<FormCategoria />} /> 
            <Route path="/editarCategoria/:id" element={<FormCategoria />} />
            <Route path="/deletarCategoria/:id" element={<DeletarCategoria />} />
            <Route path="/produtos" element={<ListaProdutos />} />
            <Route path="/cadastrarProduto" element={<FormProduto />} />
            <Route path="/editarProduto/:id" element={<FormProduto />} />
            <Route path='/deletarProduto/:id' element={<DeletarProduto />} />
          </Routes>
        </div>
        <Footer />
      </BrowserRouter>
    </>
  );
}

export default App;