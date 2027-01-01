import Item from "./Item"
import ItemCart from "./ItemCart"
import useApi from "../hooks/useApi"

const Items = ({ activCart, setCart, cart, handleDeleteCart }) => {
    const { items, loading, error } = useApi()
    return (
        <>
            {items && !loading && !error && (
                <main>
                    <ul className="list__items">
                        {items.map(item => (
                            <Item 
                                id={item.id} 
                                title={item.title} 
                                image={item.image}  
                                price={item.price}
                                desc={item.desc}
                                setCart={setCart}
                            />
                        ))}
                    </ul>
                </main>
            )}

            {loading && (
                <h2>Загрузка...</h2>
            )}

            {error && (
                <h2>Ошибка: {error}</h2>
            )}

            {activCart && (
                <main>
                    <h2>Корзина</h2>
                    <ul className="list__cart">
                        {cart.map(item => (
                            <ItemCart
                                list={item}
                                handleDeleteCart={handleDeleteCart}
                            />
                        ))}
                    </ul>
                </main>
            )}
        </>
    )
}

export default Items
