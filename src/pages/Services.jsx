import { Link } from "react-router-dom";


export default function Services(){
    return(
        <section className="store">
            <h1>Store</h1>
            <div className="item-card">
                <div className="card">
                    <Link className="card" to="/store"><img src="https://cdn.pixabay.com/photo/2018/02/18/13/57/dog-treats-3162326_1280.jpg" alt="Image" /></Link>
                    <div className="card-body">
                        <h5 className="card-title"></h5>
                        <p className="card-text">Visit our online store where we offer pet accessories, pet food and nutrition products</p>
                        <Link to="/store" className="btn btn-secondary">Visit Store</Link>
                        </div>
                </div>
                <div className="card">
                    <Link className="card" to="/services"><img src="https://cdn.pixabay.com/photo/2016/03/30/18/07/the-syringe-1291129_1280.jpg" alt="Image" /></Link>
                    <div className="card-body">
                        <h5 className="card-title"></h5>
                        <p className="card-text">To ensure the wellbeing of your pets and livestock, shedule an appointment with us</p>
                        <Link to="/serve" className="btn btn-secondary">Animal Services</Link>
                        </div>
                </div>
            </div>
        </section>
    )
}