import Cart from '../../public/cart.svg'

const Header = ({ setActivCart, activCart }) => {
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
