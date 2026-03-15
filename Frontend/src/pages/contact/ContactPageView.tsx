import { Link } from 'react-router-dom'
import { FaEnvelopeOpenText } from 'react-icons/fa'

function ContactPageView() {
  return (
    <section className="contact-page-center">
      <article className="contact-card">
        <h1>
          <FaEnvelopeOpenText aria-hidden="true" /> Contact Team
        </h1>
        <p>
          For sponsorship, mentor support, or team onboarding questions, connect with our
          operations channel and we will respond shortly.
        </p>
        <Link to="mailto:support@hackathon.local" className="contact-connect-btn">
          Əlaqə Yarat
        </Link>
      </article>
    </section>
  )
}

export default ContactPageView
