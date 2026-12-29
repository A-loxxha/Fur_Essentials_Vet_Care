import { Link } from "react-router-dom"
import cat from "../assets/cat.png"
import { useEffect, useState } from "react"


export default function Store(){

const [products, setProducts] = useState([])

useEffect(()=>{
    fetch(`${import.meta.env.VITE_API_URL}/products`)
    .then((response)=> response.json())
    .then((data)=> setProducts(data))
    .catch((error)=> console.error(error))
},[])

    if(!products){
        return <h1>....Loading Products</h1>
    }

    return(
        <section className="store">
            <h1>Store</h1>
            <div className="item-card">
                {products.map((product)=>(
                    <div className="card" key={product.id}>
                        <Link className="card" to={`/store/${product.id}`}><img src={product.thumbnail} alt="Image" /></Link>
                        <div className="card-body">
                            <h5 className="card-title">{product.title}</h5>
                            <p className="card-text">{product.description}</p>
                            <Link to={`/store/${product.id}`} className="btn btn-secondary">Get</Link>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}
