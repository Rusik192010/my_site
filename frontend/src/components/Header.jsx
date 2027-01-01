import Cart from '../assets/images/cart.svg'

const Header = ({ setActivCart }) => {
    return (
        <header>
            <h1>Интернет магазин</h1>
            <button onClick={() => {
                setActivCart()
            }}>
                <img src={Cart} alt="Cart" className='img__cart' />
            </button>
        </header>
    )
}

export default Header
