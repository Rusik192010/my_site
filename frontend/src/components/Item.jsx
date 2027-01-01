const Item = ({ id, title, desc, price, image, setCart }) => {
    return (
        <li key={id}>
            <h2 className="h2__item">{title}</h2>
            <img className="img__item" src={image} alt="image product" />
            <p className="price__item">{price}</p>
            <p className="desc__item">{desc}</p>
            <button className="in__cart" onClick={() => {
                setCart({id: id, title: title, desc: desc, price: price, image: image})
            }}>В корзину</button>
        </li>
    )
}

export default Item
