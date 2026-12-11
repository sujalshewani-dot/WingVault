import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const founders = [
  {
    name: 'Sujal Shewani',
    initials: 'SS',
    role: 'CEO & Website Developer',
    bio: 'Sujal leads WingVault and designed and developed this website, bringing the brand’s aircraft collection to life online.',
    image: '/media/founders/sujal-shewani.png',
  },
  {
    name: 'Shumas Chohan',
    initials: 'SC',
    role: 'Founder',
    bio: 'As Founder, Shumas represents the idea at the heart of WingVault: bringing aviation closer to the people who love it.',
    image: '/media/founders/shumas-chohan.png',
  },
]

const storyChapters = [
  {
    number: '01',
    title: 'The feeling of looking up',
    text: 'A familiar airline crossing the sky or the silhouette of a favourite aircraft can stay with you. WingVault brings a little of that fascination down to collection size.',
  },
  {
    number: '02',
    title: 'The details that make it yours',
    text: 'Aircraft shapes, airline colours, and the memories attached to them make every collector’s favourite different. Find the models that mean something to you.',
  },
  {
    number: '03',
    title: 'A collection that keeps growing',
    text: 'One model can mark the beginning. Add another favourite, build a fleet, or find a thoughtful gift for someone who knows their aircraft by heart.',
  },
]

export default function OurStoryPage() {
  return (
    <main className="our-story-page">
      <section className="story-hero">
        <span className="story-eyebrow">THE PEOPLE BEHIND WINGVAULT</span>
        <h1>Big aviation stories.<br /><span>Made small enough to collect.</span></h1>
        <p>
          WingVault brings the aircraft and airlines you admire a little closer, with a collection
          made for curious minds, aviation fans, and collectors.
        </p>
        <a className="story-scroll-link" href="#founders">Meet the team <ArrowRight size={14} /></a>
      </section>

      <section className="story-purpose" aria-labelledby="story-purpose-title">
        <div className="story-section-label">OUR STORY</div>
        <div>
          <h2 id="story-purpose-title">From the runway to your shelf.</h2>
          <p>
            The world of aviation is full of aircraft worth remembering. WingVault turns that
            fascination into a collection of miniature planes inspired by the airlines and
            aircraft enthusiasts know and love.
          </p>
          <p>
            This is a place for first-time collectors and lifelong aviation fans alike—a way to
            bring a favourite aircraft closer and keep discovering what makes each one special.
          </p>
        </div>
      </section>

      <section className="story-chapters" aria-labelledby="story-chapters-title">
        <div className="story-chapters-heading">
          <span className="story-eyebrow">A COLLECTOR'S JOURNEY</span>
          <h2 id="story-chapters-title">Every model connects to something bigger.</h2>
        </div>
        <div className="story-chapter-grid">
          {storyChapters.map((chapter) => (
            <article className="story-chapter" key={chapter.number}>
              <span>{chapter.number}</span>
              <h3>{chapter.title}</h3>
              <p>{chapter.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="founders-section" id="founders" aria-labelledby="founders-title">
        <div className="founders-heading">
          <div>
            <span className="story-eyebrow">LEADERSHIP AT WINGVAULT</span>
            <h2 id="founders-title">Meet Sujal &amp; Shumas</h2>
          </div>
          <p>The people guiding WingVault and its passion for aviation.</p>
        </div>
        <div className="founder-grid">
          {founders.map((founder, index) => (
            <article className="founder-card spatial-card" key={founder.name}>
              <div className={`founder-portrait${founder.image ? ' has-portrait' : ''} founder-portrait-${index + 1}`}>
                {founder.image ? (
                  <img src={founder.image} alt={founder.name} />
                ) : (
                  <>
                    <span className="founder-initials" aria-hidden="true">{founder.initials}</span>
                    <span className="founder-photo-note">Portrait coming soon</span>
                  </>
                )}
              </div>
              <div className="founder-details">
                <span>{founder.role}</span>
                <h3>{founder.name}</h3>
                <p>{founder.bio}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="story-cta">
        <div>
          <span className="story-eyebrow">FIND YOUR NEXT FAVOURITE</span>
          <h2>Explore the collection.</h2>
        </div>
        <Link className="fleet-all-link" to="/shop">Shop all aircraft <ArrowRight size={14} /></Link>
      </section>
    </main>
  )
}
