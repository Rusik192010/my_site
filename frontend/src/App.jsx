import { useState } from "react"
import Header from "./components/Header"
import Items from "./components/Items"


const App = () => {
  const [cart, setCart] = useState([])
  const [activCart, setActivCart] = useState(false)

  const handleActivCart = () => {
    setActivCart(prevState => !prevState)
  }

  const handleSetCart = (cart) => {
    setCart(prev => [...prev, cart])
  }

  const handleDeleteCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id))
  }

  console.log(cart)

  return (
    <>
      <Header setActivCart={handleActivCart} />
      <Items activCart={activCart} setCart={handleSetCart} cart={cart} handleDeleteCart={handleDeleteCart} />
    </>
  )
}

export default App
