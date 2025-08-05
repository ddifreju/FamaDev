import { useEffect, useState } from "react"
import CardCategorias from "../cardCategorias/CardCategorias";
import type Categoria from "../../../model/Categoria";
import { buscar } from "../../../services/Service";
import { DNA } from "react-loader-spinner";

function ListaCategorias() {



  const [categorias, setCategorias] = useState<Categoria[]>([])


  async function buscarCategorias() {
    try {
      await buscar('/categorias', setCategorias, {

      })
    } catch (error: any) {
      if (error.toString().includes('401')) {

      }
    }
  }

  useEffect(() => {
    buscarCategorias()
  }, [categorias])

  return (
    <>
      {categorias.length === 0 && (<DNA
        visible={true}
        width={350}
        height={350}
        ariaLabel="dna-loading"
        wrapperClass="dna-wrapper mx-auto"
      />)}
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 py-4">
        {categorias.map((categorias) => (<CardCategorias categoria={categorias} />))}
      </div>
    </>
  )
}

export default ListaCategorias