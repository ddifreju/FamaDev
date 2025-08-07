
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import type Categoria from '../../../model/Categoria';
import { buscar, deletar } from '../../../services/Service';
import { RotatingLines } from 'react-loader-spinner';

function DeletarCategoria() {
  const navigate = useNavigate();
  const [categoria, setCategoria] = useState<Categoria>({} as Categoria);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const { id } = useParams<{ id: string }>();

  console.log(id);

  async function buscarPorId(id: string) {
    try {
      await buscar(`/categorias/${id}`, setCategoria, {

      });
    } catch (error: any) {
      if (error.toString().includes('401')) {

      }
    }
  }

  function retornar() {
    navigate('/categorias');
  }

  async function deletarCategoria() {
    setIsLoading(true)
    try {
      await deletar(`/categorias/${id}`, {

      })
      alert('Erro!')
      retornar()
    } catch (error: any) {
      if (error.toString().includes('401')) {

      }
    }
    setIsLoading(false)
  }

  console.log(categoria);


  useEffect(() => {
    if (id !== undefined) {
      buscarPorId(id);
    }
  }, [id]);

  return (
    <div className="container mx-auto py-4 flex flex-col gap-4 items-center">
      <h2 className='font-bold text-sky-900 text-5xl'>Deletar categoria</h2>
      <p className='font-semibold text-sky-900 text-lg'>Você tem certeza de que deseja apagar o categoria a seguir?</p>
      <div className="border-2 rounded-lg overflow-hidden shadow-sky-900 shadow-md w-1/3 mx-auto">
        <h2 className="bg-sky-800 text-white text-xl font-bold px-4 py-2">
          Categoria
        </h2>
        <p className="bg-gray-300 px-4 py-4 text-lg font-mono">
          {categoria.descricao}
        </p>
        <div className="flex w-full text-white font-semibold">
          <button className="w-full bg-red-600 hover:bg-red-800 py-2" onClick={retornar}>
            Não
          </button>
          <button className="w-full bg-sky-600 hover:bg-sky-800 py-2 flex justify-center" onClick={deletarCategoria}>
            {isLoading ? <RotatingLines strokeColor='white' strokeWidth='5' animationDuration='0,75' width='24' /> : 'Sim'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeletarCategoria;