import heroPhoto from "../assets/herophoto.png"
import portrait from "../assets/atwork.png"
import careerPhoto from "../assets/careerphoto.png"


const vet = {
  name: 'Dr. Angela Kwahi',
  quote: 'Every paw deserves good care.',
  intro: 'Veterinary care and everyday essentials for the animals you love.',
  about: [
    'Dr. Angela is a veterinary doctor with a passion for animal health and welfare.',
    'She started Fur Essentials so pet owners could find trusted advice and quality supplies in one place.',
  ],
  motto: 'Healthy pets, happy homes.',
  approach: 'She takes time to help every owner understand what their pet needs, from the first check-up onwards.',
};

const services = [
  { title: 'Consultations', text: 'Check-ups and advice for your pet.'},
  { title: 'Vaccinations', text: 'Protection on the right schedule.'},
  { title: 'Deworming & nutrition', text: 'Parasite control and feeding guidance.'},
];

export default function About() {
  return (
    <main className="ab">
      <section className="ab-hero">
        <div className="container">
          <h1 className="ab-name">{vet.name}</h1>
          <div className="row align-items-end">
            <div className="col-md-6">
              <img src={heroPhoto} alt={vet.name} className="img-fluid ab-photo pt-3" />
            </div>
            <div className="col-md-5 offset-md-1 py-5">
              <p className="fs-4 fw-bold fst-italic">{vet.quote}</p>
              <p>{vet.intro}</p>
              {/* <Link to="/story" className="link-light fw-bold">Learn more</Link> */}
            </div>
          </div>
        </div>
      </section>

      <section id="story" className="container pb-5">
        <div className="row gy-5">
          <div className="col-md-5 offset-md-1 pt-5">
            <h2 className="ab-heading">About Angela</h2>
            {vet.about.map((p) => <p key={p}>{p}</p>)}
          </div>
          <div className="col-md-5">
            <div className="ab-frame ab-dots">
              <img src={portrait} alt={`Portrait of ${vet.name}`} className="img-fluid ab-photo" />
              <span className="ab-signature">Angela Kwahi</span>
            </div>
          </div>
        </div>
      </section>

      <section className="container pt-5">
        <div className="row align-items-end">
          <div className="col-md-6 ab-dots">
            <img src={careerPhoto} alt={`${vet.name} at work`} className="img-fluid ab-photo" />
          </div>
          <div className="col-md-5 offset-md-1 pb-5">
            <blockquote className="ab-motto">{vet.motto}</blockquote>
            <h2 className="ab-heading">Her approach</h2>
            <p>{vet.approach}</p>
          </div>
        </div>
      </section>

      <section className="ab-services py-5">
        <div className="container">
          <h2 className="ab-heading">Services</h2>
          <div className="row g-4">
            {services.map((s) => (
              <div key={s.title} className="col-md-4">
                <div className="border-top border-light pt-3">
                  <h3 className="h5 fw-bold">{s.title}</h3>
                  <p className="mb-0">{s.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}