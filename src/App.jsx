import React from "react";

const images = {
  hero: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=2000&q=85",
  village:
    "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1400&q=85",
  coast:
    "https://images.unsplash.com/photo-1498307833015-e7b400441eb8?auto=format&fit=crop&w=1400&q=85",
  portrait:
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=240&q=85",
};

function AuthorCard() {
  return (
    <aside className="author-card" id="about" aria-label="About the author">
      <img className="author-avatar" src={images.portrait} alt="Maya Bennett" />
      <div className="author-details">
        <p className="author-name">Maya Bennett</p>
        <p className="author-bio">Writer, slow traveler &amp; collector of coastlines.</p>
        <p className="author-date">May 18, 2025 · 6 min read</p>
      </div>
    </aside>
  );
}

function Figure({ src, alt, caption, className = "" }) {
  return (
    <figure className={`article-figure ${className}`}>
      <img src={src} alt={alt} loading="lazy" />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

function Sources() {
  return (
    <section className="sources" id="sources" aria-labelledby="sources-title">
      <p className="eyebrow">A few further reads</p>
      <h2 id="sources-title">Notes &amp; sources</h2>
      <ol>
        <li>
          <a href="https://www.unwto.org/sustainable-development">
            UN Tourism, Sustainable Development
          </a>
          <span> — background on tourism and the Sustainable Development Goals.</span>
        </li>
        <li>
          <a href="https://www.eea.europa.eu/en/topics/in-depth/tourism">
            European Environment Agency, Tourism
          </a>
          <span> — an overview of tourism’s environmental pressures in Europe.</span>
        </li>
        <li>
          <a href="https://www.responsibletravel.com/copy/what-is-responsible-travel">
            Responsible Travel, What is responsible travel?
          </a>
          <span> — practical principles for more thoughtful trips.</span>
        </li>
      </ol>
    </section>
  );
}

function App() {
  return (
    <div id="top">
      <main className="page-shell">
        <nav className="section-nav" aria-label="Jump to a section">
          <p className="section-nav-label">ON THIS PAGE</p>
          <a href="#top">The story</a>
          <a href="#about">About the author</a>
          <a href="#arriving">Arriving slowly</a>
          <a href="#small-choices">The small choices</a>
          <a href="#leave-room">Leave room</a>
          <a href="#sources">Notes &amp; sources</a>
        </nav>

        <div className="story-column">
          <section className="intro" aria-labelledby="page-title">
            <p className="eyebrow">Travel · Portugal</p>
            <h1 id="page-title">A slower kind of coast</h1>
            <p className="intro-deck">
              On finding your way to the little villages that ask you to stay a while.
            </p>
          </section>

          <Figure
            className="hero-figure"
            src={images.hero}
            alt="Soft waves rolling onto a quiet coastline"
            caption="The Atlantic, just before the village wakes."
          />

          <div className="article-layout" id="story">
            <article className="article-body">
              <AuthorCard />
              <p className="article-lede">
                The best thing we did in the Algarve was miss a turn. Our map went quiet,
                the road narrowed, and somewhere between the olive trees and the sea, we
                found a place that wasn’t in our plans.
              </p>
              <p>
                Salema is small enough to cross on foot before your coffee cools. Fishing
                boats rest on the sand beside striped umbrellas; laundry moves gently
                between whitewashed houses. Nobody seems to be hurrying toward anything.
              </p>

              <section id="arriving">
                <h2><span className="section-number">01</span> Arriving slowly</h2>
                <p>
                  We took the local bus from Lagos and watched the landscape change from
                  busy streets to open hills. It took longer than a car would have. That
                  was the point. The journey became part of the day instead of something
                  to get through.
                </p>
                <p>
                  Traveling at a gentler pace often means seeing more, not less: the
                  names of small stops, the baker carrying warm bread, the familiar
                  faces getting on and off along the way.
                </p>
                <Figure
                  src={images.village}
                  alt="Colorful houses gathered along a Mediterranean hillside"
                  caption="A patchwork of homes tucked into the hillside."
                />
              </section>

              <section id="small-choices">
                <h2><span className="section-number">02</span> The small choices</h2>
                <p>
                  Staying in a family-run guesthouse and eating where the neighbors eat
                  are small decisions, but they help keep more of a trip connected to
                  the people who call a place home. We found grilled sardines at a
                  family table, then came back the next night because the owner
                  remembered our names.
                </p>
                <blockquote>
                  “A place opens up when you give it time to notice you.”
                </blockquote>
                <p>
                  No checklist can make a visit meaningful. But asking before taking a
                  photo, carrying a refillable bottle, and choosing local guides are
                  simple ways to travel with a little more care.
                </p>
                <Figure
                  src={images.coast}
                  alt="A coastal town perched above clear blue water"
                  caption="The coast is best seen on foot, with nowhere urgent to be."
                />
              </section>

              <section id="leave-room">
                <h2><span className="section-number">03</span> Leave room</h2>
                <p>
                  On our last morning, we walked the long way to the water. We had no
                  tickets, no reservation, no plan beyond the next bend. The village
                  carried on around us, and for a little while, we got to be part of
                  its ordinary day.
                </p>
                <p>
                  Maybe that’s the souvenir worth bringing home: not a packed itinerary,
                  but the feeling of having left enough space for somewhere to surprise
                  you.
                </p>
              </section>

              <Sources />
            </article>
          </div>
        </div>
      </main>
      <footer className="site-footer">
        <p className="footer-note">Thoughtful travel · Portugal</p>
        <p className="footer-copyright">Ethan Jeng © 2026. All rights reserved.</p>
        <a className="back-top" href="#top">Back to top ↑</a>
      </footer>
    </div>
  );
}

export default App;
