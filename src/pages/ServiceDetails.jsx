import { useEffect, useState } from "react"

import emergency from "../assets/Emergency.png"
import surgical from "../assets/Surgical.png"
import vaccination from "../assets/Vaccination.png"
import veterinary from "../assets/veterinary.png"

// const [service, setServices] = useState()

// useEffect(()=>{
//     fetch("")
//     .then((response)=> response.json())
//     .then((data)=> setServices(data))
// },[])

const services = [
    {id: 1, service:"General Veterinary Consultation", description:"Comprehensive health examinations, diagnosis, and treatment of common illnesses to keep your pets healthy and comfortable", image:veterinary},
    {id: 1, service:"Vaccination & Preventive Care", description:"Protect your pets against common infectious diseases through appropriate vaccination schedules, routine health checks, and preventive treatments.", image: vaccination},
    {id: 1, service:"Surgical Services", description:"Professional surgical care for pets, including routine procedures and other medically necessary operations", image: surgical},
    {id: 1, service:"Emergency & Critical Care", description:"Veterinary assessment and treatment for pets experiencing sudden illnesses, injuries, and other urgent medical conditions", image: emergency}
]

export default function ServiceDetails(){

    return(
        <section className="services">
            <div>
                <h1>Services</h1>
               <div className="service-wrapper">
                    {services.map((service)=>{
                        return(
                            <div className="service-card" key={service.id}>
                                <div className="card">
                                    <img src={service.image} alt="image"/>
                                    <h5 className="pt-3">{service.service}</h5>
                                    <p>{service.description}</p>
                                </div>
                            </div>
                        )
                    })}
               </div>
            </div>
        </section>
    )
}