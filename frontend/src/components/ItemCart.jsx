import Delete from '../assets/images/trash-fill.svg'

const ItemCart = ({ list, handleDeleteCart }) => {
    return (
        <li key={list.id}>
            <h2>{list.title}</h2>
            <p>{list.desc}</p>
            <p>{list.price}</p>
            <img className="img__item" src={list.image} alt="" />
            <button className="delete__btn" onClick={() => {
                handleDeleteCart(list.id)
            }}>
                <img src={Delete} alt="" />
            </button>
        </li>
    )
}

export default ItemCart
