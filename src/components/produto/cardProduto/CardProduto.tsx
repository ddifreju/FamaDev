// import { Link } from 'react-router-dom';
import type Produto from "../../../model/Produto";

interface cardProdutoProps {
  produto: Produto;
}

function CardProduto({ produto }: cardProdutoProps) {
  return (
    <div className="border-2 rounded-lg overflow-hidden shadow-sky-900 shadow-md">
      <div className="flex gap-4 items-center bg-sky-800 p-2">
      </div>
      <div className="px-2">
        <h3 className="font-semibold text-sky-800">{produto.titulo}</h3>
        <p className="text-sm">{produto.texto}</p>
        <p className="text-sm">tema: {produto.categoria?.descricao}</p>
        <p className="text-sm">
          data:{' '}
          {new Intl.DateTimeFormat(undefined, {
            dateStyle: 'full',
            timeStyle: 'medium',
            timeZone: 'America/Sao_Paulo',
          }).format(new Date(produto.data))}
        </p>
      </div>
      {/* <div className="flex w-full text-white font-semibold">
        <Link
          to={`/editarProduto/${produto.id}`}
          className="bg-sky-600 hover:bg-sky-800 w-full py-1 cursor-pointer text-center"
        >
          Editar
        </Link>
        <Link
          to={`/deletarProduto/${produto.id}`}
          className="bg-red-600 hover:bg-red-800 w-full py-1 cursor-pointer text-center"
        >
          Deletar
        </Link>
      </div> */}
    </div>
  );
}

export default CardProduto;