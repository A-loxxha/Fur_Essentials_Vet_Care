import { Link } from "react-router-dom";
import cat from "../assets/cat.png"
import husky from "../assets/husky.png"
import horse from "../assets/horse.png"

export default function Hero(){
    return(
        <section className="hero">
            <div id="heroCarousel" className="carousel slide carousel-fade"
                    data-bs-ride="carousel" data-bs-interval="5000">

                <div className="carousel-indicators">
                <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
                <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="1" aria-label="Slide 2"></button>
                <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="2" aria-label="Slide 3"></button>
                </div>

                <div className="carousel-inner">
                <div className="carousel-item active">
                    <img src={husky} alt="Slide 1"/>
                </div>
                <div className="carousel-item">
                    <img src={cat} alt="Slide 2"/>
                </div>
                <div className="carousel-item">
                    <img src={horse} alt="Slide 3"/>
                </div>
                </div>

                <button className="carousel-control-prev" type="button" data-bs-target="#heroCarousel" data-bs-slide="prev">
                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Previous</span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#heroCarousel" data-bs-slide="next">
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Next</span>
                </button>
            </div>

            <div className="hero-content">
                <div className="container">
                <h1>Fur Essentials Vetcare</h1>
                <p className="mt-3 mb-4">Offering quality and life changing services for your animals</p>
                <Link to="/services" className="btn btn-light px-4">View Services</Link>
                </div>
            </div>
            </section>
    )
}