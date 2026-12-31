import Item from "./Item"


const Items = () => {
    const items = [
        {id: 1, title: 'Морковь'},
        {id: 2, title: 'Свёкла'},
        {id: 3, title: 'Арбуз'}
    ]
    return (
        <main>
            <ul className="list__items">
                {items.map(item => (
                    <Item key={item.id} title={item.title} />
                ))}
            </ul>
        </main>
    )
}

export default Items
