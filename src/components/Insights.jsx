import { ArrowRight } from 'lucide-react'
import { clinic } from '../data/clinic'

const POSTS = [
  {
    title: 'What is the difference between professional cleaning and regular brushing?',
    excerpt:
      'Brushing removes daily plaque; clinic scaling removes hardened tartar your brush cannot reach — especially under the gum line.',
    author: clinic.doctor.name,
    avatar: clinic.doctor.image,
    img: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=700&q=80',
    imgAlt: 'Dental hygienist performing professional teeth cleaning',
    read: '10 Min read',
    date: 'March 12, 2026',
  },
  {
    title: 'When should I visit a dentist for tooth pain or sensitivity?',
    excerpt:
      'Persistent pain, swelling, or sudden sensitivity are signals to book soon — early care often saves the natural tooth.',
    author: clinic.doctor.name,
    avatar: clinic.doctor.image,
    img: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=700&q=80',
    imgAlt: 'Patient consulting a dentist about tooth discomfort',
    read: '8 Min read',
    date: 'March 12, 2026',
  },
  {
    title: 'How does modern dental tech make treatments gentler?',
    excerpt:
      'Better diagnostics and precise instruments help us plan calmly, reduce chair time, and keep procedures more comfortable.',
    author: clinic.doctor.name,
    avatar: clinic.doctor.image,
    img: 'https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?auto=format&fit=crop&w=700&q=80',
    imgAlt: 'Modern dental technology used during gentle treatment',
    read: '6 Min read',
    date: 'March 12, 2026',
  },
]

export default function Insights() {
  return (
    <section className="insights" id="blog">
      <div className="container">
        <div className="insights-head">
          <span className="eyebrow">Our Insights</span>
          <h2>Dental care answers for healthier, longer-lasting smiles</h2>
          <p className="insights-lead">
            Practical guidance from {clinic.doctor.name} for families deciding when to book cleaning,
            whitening, braces, or restorative care in Clifton.
          </p>
        </div>

        <div className="blog-grid">
          {POSTS.map((post) => (
            <article key={post.title} className="blog-card">
              <div className="blog-thumb">
                <img src={post.img} alt={post.imgAlt} />
                <span className="blog-tag">Dental Health</span>
              </div>
              <div className="blog-body">
                <div className="blog-meta">
                  <div className="who">
                    <img src={post.avatar} alt={post.author} />
                    {post.author} · {post.read}
                  </div>
                  <time dateTime="2026-03-12">{post.date}</time>
                </div>
                <h3>{post.title}</h3>
                <p className="blog-excerpt">{post.excerpt}</p>
                <a href="#contact" className="learn-more">
                  Book a visit <ArrowRight size={14} />
                </a>
              </div>
            </article>
          ))}
        </div>

        <a href="#faq" className="btn btn-primary">
          More questions answered
          <span className="btn-arrow">
            <ArrowRight size={16} />
          </span>
        </a>
      </div>
    </section>
  )
}
