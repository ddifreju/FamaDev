import { Link, useNavigate } from "react-router-dom";

function Navbar() {

  const navigate = useNavigate()


  function logout() {
    alert('Volte sempre!')
    navigate('/')
  }

  return (
    <>
      <div
        className="w-full flex justify-center py-4 bg-pink-900 text-white"
      >
        <div className="container flex justify-between text-lg">
          <Link to='/home' className="font-bold font-mono text-2xl">FarmaDev</Link>
          <div className="flex gap-4"> 
            <Link to='/produtos' className="hover:underline" >Produtos</Link>
            <Link to='/categorias' className="hover:underline" >Categorias</Link>
            <Link to='/cadastrarCategoria' className="hover:underline" >Cadastrar categorias</Link>
            <Link to='/perfil' className="hover:underline">Perfil</Link> 
            <Link to='' onClick={logout} className="hover:underline" >Sair</Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default Navbar;