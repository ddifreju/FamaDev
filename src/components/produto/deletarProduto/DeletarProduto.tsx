import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import type Produto from '../../../model/Produto';
import { buscar, deletar } from '../../../services/Service';

function DeletarProduto() {
  const [produto, setProduto] = useState<Produto>({} as Produto);

  const navigate = useNavigate()

  const { id } = useParams<{ id: string }>();


  async function getProdutoById(id: string) {
    await buscar(`/produtos/${id}`, setProduto, {
    });
  }

  useEffect(() => {
    getProdutoById(id!);
  }, [id]);


  async function deletarProduto() {
    try {
      await deletar(`/produtos/${id}`, {
      });
    } catch (error) {
      if (error instanceof Error)
        if (error.toString().includes('401')) {
        } else {
          alert('Erro ao deletar esse produto')
        }
    }
  }

  return (
    <div className="container mx-auto my-10">
      <h2 className='text-sky-900 font-bold text-center text-5xl'>Deletar Produto</h2>
      <p className='text-sky-900 text-center font-semibold mt-4'>Tem certeza de que quer apagar a produto:</p>

      <div className='w-1/3 mx-auto mt-6'>
        <div className="border-2 rounded-lg overflow-hidden shadow-sky-900 shadow-md">
          <div className="flex gap-4 items-center bg-sky-800 p-2">
          </div>
          <div className="px-4 py-2">
            <h3 className="font-semibold text-sky-800">{produto.titulo}</h3>
            <p className="text-sm">{produto.texto}</p>
            <p className="text-sm">categoria: {produto.categoria?.descricao}</p>
          </div>
          <div className="flex w-full text-white font-semibold"></div>
        </div>
      </div>

      <div className='w-1/3 mx-auto flex gap-4 justify-center mt-10'>
        <button className='bg-sky-600 hover:bg-sky-800 text-white font-bold px-4 py-2 rounded-lg' onClick={() => navigate('/produtos')}>Cancelar</button>
        <button className='bg-red-600 hover:bg-red-800 text-white font-bold px-4 py-2 rounded-lg' onClick={deletarProduto}>Apagar</button>
      </div>
    </div>
  );
}

export default DeletarProduto;