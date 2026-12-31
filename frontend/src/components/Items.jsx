import Item from "./Item"
import useApi from "../hooks/useApi"

const Items = ({ activCart }) => {
    const { items, loading, error } = useApi()
    return (
        <>
            {items && !loading && !error && (
                <main>
                    <ul className="list__items">
                        {items.map(item => (
                            <Item key={item.id} title={item.title} />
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
                <h2>Корзина</h2>
            )}
        </>
    )
}

export default Items
