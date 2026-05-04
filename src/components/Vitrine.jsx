import { useEffect, useState } from 'react'
import styles from './vitrine.module.css'

export function Vitrine() {
  const [produtos, setProdutos] = useState([])
  const [carregando, setCarregando] = useState(true)
  const categoriaDestaque = 'smartphones'

  const formatarPreco = (valor) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(valor)
  }

  useEffect(() => {
    const buscarProdutos = async () => {
      try {
        const resposta = await fetch(
          `https://dummyjson.com/products/category/${categoriaDestaque}`,
        )
        const dados = await resposta.json()

        setProdutos(dados.products ?? [])
      } catch {
        setProdutos([])
      } finally {
        setCarregando(false)
      }
    }

    buscarProdutos()
  }, [])

  if (carregando) {
    return (
      <main className={styles.loaderContainer}>
        <p className={styles.loaderText}>Carregando catálogo... 📦</p>
      </main>
    )
  }

  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <span className={styles.subtitle}>Categoria em destaque</span>
        <h1 className={styles.tituloMain}>Vitrine de E-commerce</h1>
        <p className={styles.descricaoHeader}>
          Produtos carregados via API real da DummyJSON.
        </p>
        <div className={styles.linha}></div>
      </header>

      <section className={styles.categoryBar} aria-label="Categoria selecionada">
        <span className={styles.categoryLabel}>Filtro aplicado</span>
        <strong className={styles.categoryName}>{categoriaDestaque}</strong>
      </section>

      <section className={styles.grid}>
        {produtos.map((item) => (
          <div key={item.id} className={styles.card}>
            <div className={styles.imageWrapper}>
              <img src={item.thumbnail} alt={item.title} className={styles.foto} />
            </div>

            <div className={styles.info}>
              <h3 className={styles.produtoNome}>{item.title}</h3>
              <div className={styles.footerCard}>
                <span className={styles.cifra}>Preço</span>
                <span className={styles.valor}>{formatarPreco(item.price)}</span>
              </div>
            </div>
          </div>
        ))}
      </section>
    </main>
  )
}