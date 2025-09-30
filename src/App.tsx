import Header from './components/Header'
import Produtos from './containers/Produtos'

import { GlobalStyle } from './styles'
import { adicionarAoCarrinho } from './store/reducers/carrinho'
import { favoritar } from './store/reducers/favoritos'
import { useGetProdutosQuery } from './store/services/api'
import { RootState, store } from './store/index'
import { useDispatch, useSelector } from 'react-redux'

import { Provider } from 'react-redux'

export type Produto = {
  id: number
  nome: string
  preco: number
  imagem: string
}

function App() {
  const { data: produtos, isLoading } = useGetProdutosQuery()
  const dispatch = useDispatch()
  const carrinho = useSelector((state: RootState) => state.carrinho.itens)
  const favoritos = useSelector((state: RootState) => state.favoritos.itens)

  function adicionarAoCarrinhoHandler(produto: Produto) {
    dispatch(adicionarAoCarrinho(produto))
  }

  function favoritarHandler(produto: Produto) {
    dispatch(favoritar(produto))
  }

  if (isLoading) {
    return <h1>Carregando produtos...</h1>
  }
  if (!produtos) {
    return <h1>Nenhum produto encontrado.</h1>
  }

  return (
    <Provider store={store}>
      <GlobalStyle />
      <div className="container">
        <Header favoritos={favoritos} itensNoCarrinho={carrinho} />
        <Produtos
          produtos={produtos}
          favoritos={favoritos}
          favoritar={favoritarHandler}
          adicionarAoCarrinho={adicionarAoCarrinhoHandler}
        />
      </div>
    </Provider>
  )
}

export default App
