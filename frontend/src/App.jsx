import { useState } from "react"
import Header from "./components/Header"
import Items from "./components/Items"


const App = () => {
  const [cart, setCart] = useState([])
  const [activCart, setActivCart] = useState(false)

  const handleActivCart = () => {
    setActivCart(prevState => !prevState)
  }

  console.log(typeof cart, cart)

  const handleSetCart = (cart) => {
    setCart(prev => [...prev, cart])
  }

  return (
    <>
      <Header setActivCart={handleActivCart} />
      <Items activCart={activCart} setCart={handleSetCart} cart={cart} />
    </>
  )
}

export default App
