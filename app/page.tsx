import Link from 'next/link';
import { Bio } from './bio';
import { HomeVisual } from './home-visual';
import { profiles } from './site';
import { formatMonth, notes, posts } from './writing';

export default function Home() {
  return (
    <div className="home-layout">
      <div className="home-copy">
        <h1 className="site-title">
          <a href={profiles.linkedin} target="_blank" rel="noopener noreferrer">
            @shafiyaftali
          </a>
        </h1>
        <Bio short={<ShortBio />} long={<LongBio />} />
        <section className="home-section" aria-labelledby="notes-heading">
          <h2 id="notes-heading">Notes</h2>
          <ul className="notes-list">
            {notes.map(({ slug, title }) => (
              <li key={slug}>
                <Link href={`/${slug}`}>{title}</Link>
              </li>
            ))}
          </ul>
        </section>
        <section className="home-section" aria-labelledby="blogs-heading">
          <h2 id="blogs-heading">Blogs</h2>
          <div className="blog-list">
            {posts.map(({ slug, title, date }) => (
              <Link key={slug} href={`/${slug}`} className="blog-row">
                <span>{title}</span>
                <time dateTime={date}>{formatMonth(date)}</time>
              </Link>
            ))}
          </div>
        </section>
      </div>
      <HomeVisual />
    </div>
  );
}

function ShortBio() {
  return (
    <>
      <p>
        I’m a full-stack software engineer. I work at <Link href="/experience">Samson Properties</Link>,
        where I build real estate platforms and led development of{' '}
        <Link href="/samson-university">Samson University</Link>. I’ve been building for the web for over
        four years, across real estate, e-commerce, and education.
      </p>
      <p>
        I care about software that looks great, loads fast, and is easy to maintain. Teaching and
        mentoring other developers has become one of my favorite parts of the job.
      </p>
    </>
  );
}

function LongBio() {
  return (
    <>
      <p>My journey into software started with a simple question: how does the web actually work?</p>
      <p>
        That curiosity turned into long nights with Harvard’s CS50, Zero To Mastery, and Cisco Networking
        Academy. I learned JavaScript, Python, Java, C++, SQL, networking, and system design, one course
        and one project at a time.
      </p>
      <p>
        Around the same time, I was writing C++ and Python for VEX Robotics competitions. Code that
        controls a real robot either works or it doesn’t, and that taught me to care about efficient,
        reliable solutions.
      </p>
      <p>
        My first web job was an internship at MySecureKid in Arlington in 2021. I built and tested
        features in HTML, CSS, and JavaScript, and learned how teams ship through code reviews and
        sprints.
      </p>
      <p>
        In 2022, I taught HTML, CSS, JavaScript, and Shopify at iCode School. Mentoring students on
        debugging and clean code made me a better engineer. You don’t really understand something until
        you can explain it.
      </p>
      <p>
        At MobileSentrix, I worked on e-commerce with React and Magento. I cut page load times with
        memoization, code splitting, and skeleton loading, and wrote the documentation and standards that
        helped new engineers onboard faster. At Xpress Promotion, I built responsive sites with React,
        Next.js, and WordPress, with a focus on <Link href="/fast-front-ends">accessibility and
        performance</Link>.
      </p>
      <p>
        Since 2025, I’ve been a full-stack developer at Samson Properties in Chantilly, Virginia. I build{' '}
        <Link href="/real-estate-platforms">real estate platforms</Link> and MLS-driven APIs with React,
        Next.js, WordPress, and Supabase. I also led development of{' '}
        <Link href="/samson-university">Samson University</Link>, a video learning platform for our agents
        with a Next.js web app and an Expo mobile app.
      </p>
      <p>
        Today, I focus on building scalable web applications, making them fast, and helping teams ship
        high-quality software. If you want to chat about tech or opportunities, find me on{' '}
        <a href={profiles.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
        .
      </p>
    </>
  );
}
