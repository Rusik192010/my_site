import { useState } from "react"
import Header from "./components/Header"
import Items from "./components/Items"


const App = () => {
  const [cart, setCart] = useState([])
  const [activCart, setActivCart] = useState(false)

  const handleActivCart = () => {
    setActivCart(prevState => !prevState)
  }

  console.log(activCart)

  return (
    <>
      <Header setActivCart={handleActivCart} activCart={activCart} />
      <Items activCart={activCart} />
    </>
  )
}

export default App
