import { useEffect, useState, type ChangeEvent } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import type Categoria from '../../../model/Categoria';
import { atualizar, buscar, cadastrar } from '../../../services/Service';
import { RotatingLines } from 'react-loader-spinner';

function FormCategoria() {
  const navigate = useNavigate();
  const [categoria, setCategoria] = useState<Categoria>({} as Categoria);
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const {id} = useParams<{id: string}>()
  

  async function buscarPorId(id: string) {
    try {
      await buscar(`/categorias/${id}`, setCategoria, {
      })
    } catch (error: any) {
      if(error.toString().includes('401')) {
      }
    }
  }

  function atualizarEstado(e: ChangeEvent<HTMLInputElement>) {
    setCategoria({
      ...categoria,
      [e.target.name]: e.target.value
    })
  }

  function retornar() {
    navigate('/categorias')
  }

  async function gerarNovaCategoria(e: ChangeEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsLoading(true)

    if(id !== undefined) {
      try {
        await atualizar('/categorias', categoria, setCategoria, {

        })
        alert('A categoria foi atualizado...')
      } catch (error: any) {
        if (error.toString().includes('401')) {

        } else {
          alert('Erro ao atualizar a categoria')
        }
      }
    } else {
      try {
        await cadastrar('/categorias', categoria, setCategoria, {

        })
        alert('O categoria foi cadastrado...')
      } catch (error: any) {
        if (error.toString().includes('401')) {

        } else {
          alert('Erro ao cadastrar o categoria')
        }
      }
    }

    setIsLoading(false)
    retornar()
  }


  useEffect(() => {
    if(id !== undefined) {
      buscarPorId(id)
    }
  }, [id])



  return (
    <div className="container mx-auto py-4">
      <h2 className="font-bold text-sky-900 text-5xl text-center">
        {id === undefined ? 'Cadastrar' : 'Atualizar'} Categoria
      </h2>
      <form className="w-1/2 mx-auto mt-4" onSubmit={gerarNovaCategoria}>
        <div className="flex flex-col gap-1">
          <label
            htmlFor="descricao"
            className="font-semibold text-lg text-sky-900"
          >
            Descrição:
          </label>
          <input
            id="descricao"
            name="descricao"
            type="text"
            placeholder="Digite a descrição da nova categoria..."
            className="border-sky-900 text-sky-950 border-2 rounded-lg px-4 py-2 text-lg font-semibold"
            value={categoria.descricao}
            onChange={(e: ChangeEvent<HTMLInputElement>) => atualizarEstado(e)}
          />
        </div>
        <button className="mx-auto w-1/2 bg-sky-600  mt-8 py-2 text-lg font-bold text-white uppercase rounded-xl hover:bg-sky-800 cursor-pointer flex justify-center">
          {
            isLoading 
            ? <RotatingLines strokeColor='white' strokeWidth='5' animationDuration='0,75' width='24' /> 
            : <span>{id === undefined ? 'Cadastrar' : 'Atualizar'}</span>
          }
        </button>
      </form>
    </div>
  );
}

export default FormCategoria;