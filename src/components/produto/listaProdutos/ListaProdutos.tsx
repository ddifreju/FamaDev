import CardProduto from "../cardProduto/CardProduto"
import { useEffect, useState } from "react"
import type Produto from "../../../model/Produto"
import { buscar } from "../../../services/Service"

function ListaProdutos() {

    const [produtos, setProdutos] = useState<Produto[]>([])

  async function buscarProdutos() {
    try {
      await buscar('/produtos', setProdutos, {
       
      })
    } catch (error: any) {
      if (error.toString().includes('401')) {
      
      }
    }
  }



  useEffect(() => {
    buscarProdutos()
  }, [produtos])

  return (
    <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 py-4">
      {produtos.map((produto) => (<CardProduto produto={produto} />))}
    </div>
  )
}

export default ListaProdutos