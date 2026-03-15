import { Link } from 'react-router-dom'
import { FaArrowLeft } from 'react-icons/fa'

function AboutPageView() {
  return (
    <section className="page">
      <Link to="/events" className="about-back-btn">
        <FaArrowLeft aria-hidden="true" /> Geri
      </Link>
      <h1>About</h1>
      <p>
        Bu sample bolme auth axinini test etmek ucundur. Buradan sonra real API
        query/mutation call-lari ile modul sehvlerinin idaresi qurula biler.
      </p>
    </section>
  )
}

export default AboutPageView
