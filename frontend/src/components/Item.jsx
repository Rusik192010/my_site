import { useState } from "react"

const Item = ({ id, title, desc, price, image, setCart }) => {
    const [onState, setOnState] = useState(false)

    return (
        <li key={id}>
            <h2 className="h2__item">{title}</h2>
            <img className="img__item" src={image} alt="image product" />
            <p className="price__item">{price}</p>
            <p className="desc__item">{desc}</p>
            <button className="in__cart" onClick={() => {
                setOnState(true)
                if (onState == true) {
                    alert('Товар уже в корзине')
                }
                setCart({id: id, title: title, desc: desc, price: price, image: image})
            }}>{onState != true ? 'В корзину' : 'Товар уже в корзине'}</button>
        </li>
    )
}

export default Item
