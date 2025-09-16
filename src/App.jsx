import { useState, useEffect } from 'react'
import './App.css'
import { useForm } from 'react-hook-form'

function App() {
  const { register, handleSubmit, reset, setFocus } = useForm()
  const [ resposta1, setResposta1 ] = useState("")
  const [ resposta2, setResposta2 ] = useState("")

  useEffect(() => {
    setFocus("nome")
  }, [])

  function calculaPeso(data) {
    const nome = data.nome
    const peso = Number(data.peso)
    const cartao = data.cartao
    const pagto = data.pagto

    alert(pagto)

    let valor = (peso / 1000) * 90
  
    if (cartao == true) {
      valor = valor * 0.90
    } 

    setResposta1(`Estimado Cliente: ${nome} - Peso ${peso} gr`)
    setResposta2(`Valor a Pagar R$: 
      ${valor.toLocaleString("pt-br", {minimumFractionDigits: 2})}`)

  }

  function limparCampos() {
    setResposta1("")
    setResposta2("")
    setFocus("nome")
    reset({
      nome: "",
      peso: "",
      cartao: false
    })
  }

  return (
    <>
      <img src="./buffet.jpg" alt="Buffet" />
      <h1>Restaurante e Buffet Avenida</h1>
      <h2>Cálculo do Valor das Refeições</h2>
      <hr />
      <form onSubmit={handleSubmit(calculaPeso)}
            onReset={limparCampos} >
        <p>
          <label htmlFor="nome">Nome do Cliente: </label>
          <input type="text" required className='campos' 
            {...register("nome")} />
        </p>
        <p>
          <label htmlFor="peso">Peso do Prato (gr): </label>
          <input type="number" required className='campos' 
            {...register("peso")} />
        </p>
        <p>
          <input type="checkbox" id="cartao" 
            {...register("cartao")} />
          <label htmlFor="cartao" className='cartao'>
            Possui Cartão Clube Avenida
          </label>
        </p>
        <p>
          <label htmlFor="pagto">Forma de Pagto:</label>
          <input type="radio" id="pagto" 
            {...register("pagto")} value="dinheiro" required />Dinheiro
          <input type="radio" 
            {...register("pagto")} value="cartao" required />Cartão
          <input type="radio" 
            {...register("pagto")} value="pix" required />PIX
        </p>
        <p>
          <input type="submit" value="Calcular" className='btn submit'/>
          <input type="reset" value="Limpar" className='btn reset'/>
        </p>
      </form>
      <h2>{resposta1}</h2>
      <h2>{resposta2}</h2>
    </>
  )
}

export default App
