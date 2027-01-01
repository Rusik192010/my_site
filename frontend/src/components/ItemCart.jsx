const ItemCart = ({ list }) => {
    console.log('ItemCart получил:', list)
    return (
        <li>
            <h2>{list.title}</h2>
            <p>{list.desc}</p>
            <p>{list.price}</p>
            <img className="img__item" src={list.image} alt="" />
        </li>
    )
}

export default ItemCart
