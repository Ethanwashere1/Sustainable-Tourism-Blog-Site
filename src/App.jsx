import React from "react";

const sustainableTourismImages = {
  baliBeach:
    "https://images.squarespace-cdn.com/content/v1/6397c7c62b0a4b36fc991137/1673505702773-EB32BZC0FSM9PHG66LHW/647A8823-Edit.jpg?format=1500w",
  Airplane:
    "https://assets.weforum.org/article/image/iz7TWfgeyWeJFj8fci-yzXIkB0BQKJz1Uk5VsRzUS88.jpg?w=1440",
  madridVrTourism:
    "https://preview.redd.it/tourists-in-madrid-wearing-virtual-reality-headsets-v0-fw5g5z2cxomg1.jpeg?width=640&crop=smart&auto=webp&s=8c88f79cd06a50f78e45524a2d446f63caee2034",
};

const vrTourismRedditPostUrl =
  "https://www.reddit.com/r/mildlyinteresting/comments/1rj3yrc/tourists_in_madrid_wearing_virtual_reality/";

const sustainableTourismApaReferences = [
  {
    author: null,
    date: "2025, July 23",
    title: "Ai plays pivotal role in reshaping how we explore the World",
    publisher: "IEEE Technology for a Sustainable Climate",
    publisherBeforeDate: true,
    url: "https://sustainable-climate.ieee.org/news/exploring-world-with-ai/",
  },
  {
    author: "Erzan, S., Bergh, T. van den, & Sanekommu, D.",
    date: "2023, November 30",
    title: "Artificial intelligence can make aviation more sustainable",
    publisher: "World Economic Forum",
    url: "https://www.weforum.org/stories/emerging-technologies/3-ways-ai-can-revolutionize-sustainable-aviation",
  },
  {
    author: "Gokkon, B.",
    date: "2024, June 22",
    title:
      "Bali’s rapid coastal erosion threatens Island’s Ecosystems & Communities: Study",
    publisher: "Conservation news",
    url: "https://news.mongabay.com/2024/06/balis-rapid-coastal-erosion-threatens-islands-ecosystems-communities-study/",
  },
  {
    author: "Hansen, D.",
    date: "2023, January 21",
    title: "Most beautiful beaches in Bali",
    publisher: "Sydney & Davis",
    url: "https://www.sydneyandavis.com/destination/most-beautiful-beaches-in-bali",
  },
  {
    author: null,
    date: "n.d.",
    title:
      "R/mildlyinteresting on reddit: Tourists in Madrid wearing virtual reality headsets",
    italicTitle: false,
    url: vrTourismRedditPostUrl,
  },
  {
    author: "Sun, Y.-Y., Faturay, F., Lenzen, M., Gössling, S., & Higham, J.",
    date: "2024, December 10",
    title: "Drivers of global tourism carbon emissions",
    publisher: "Nature News",
    url: "https://www.nature.com/articles/s41467-024-54582-7",
  },
];

function AuthorCard() {
  return (
    <aside className="author-card" id="about" aria-label="About the author">
      <div className="author-avatar" aria-hidden="true">EJ</div>
      <div className="author-details">
        <p className="author-name">Ethan Jeng</p>
        <p className="author-bio">Technologist, visionary &amp; human optimist</p>
        <p className="author-date">Dec 2, 2026 · 6 min read</p>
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

function References() {
  return (
    <section className="references" id="references" aria-labelledby="references-title">
      <h2 id="references-title">References</h2>
      <ol className="apa-references">
        {sustainableTourismApaReferences.map((reference) => (
          <li key={reference.url}>
            {reference.author ? (
              <>
                {reference.author} ({reference.date}).{" "}
                <cite>
                  <a href={reference.url}>{reference.title}</a>
                </cite>
                . {reference.publisher}.{" "}
                <a href={reference.url}>{reference.url}</a>
              </>
            ) : (
              <>
                {reference.italicTitle === false ? (
                  <a href={reference.url}>{reference.title}</a>
                ) : (
                  <cite>
                    <a href={reference.url}>{reference.title}</a>
                  </cite>
                )}
                .{" "}
                {reference.publisherBeforeDate && (
                  <>
                    {reference.publisher}.{" "}
                  </>
                )}
                ({reference.date}).{" "}
                {!reference.publisherBeforeDate && reference.publisher && (
                  <>
                    {reference.publisher}.{" "}
                  </>
                )}
                <a href={reference.url}>{reference.url}</a>
              </>
            )}
          </li>
        ))}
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
          <a href="#top">Overview</a>
          <a href="#about">About</a>
          <a href="#arriving">The problem</a>
          <a href="#small-choices">What can be done?</a>
          <a href="#leave-room">Conclusion</a>
          <a href="#references">References</a>
        </nav>

        <div className="story-column">
          <section className="intro" aria-labelledby="page-title">
            <p className="eyebrow">Travel · Sustainability</p>
            <h1 id="page-title">AI Augmentation: A New Approach to Sustainable Tourism</h1>
            <p className="intro-deck">
              This blog outlines a better future for tourism, where technology and human values work together to create meaningful experiences.
            </p>
          </section>

          <Figure
            className="hero-figure"
            src={sustainableTourismImages.baliBeach}
            alt="Kelingking Beach on Nusa Penida, Bali"
            caption={
              <>
                <strong>Figure 1.</strong> <cite>Kelingking Beach, Bali</cite>.{" "}
                <em>Note.</em> Photograph from{" "}
                <a href="https://www.sydneyandavis.com/destination/most-beautiful-beaches-in-bali">
                  Hansen (2023)
                </a>
                .
              </>
            }
          />

          <div className="article-layout" id="story">
            <article className="article-body">
              <AuthorCard />
              <p className="article-lede">
                This beach is one of the most beautiful in the world. The sand is soft and white, the water is clear and warm, and the sun sets in a blaze of color. But it is also one of the most crowded. Tourists from around the world come here to take photos, swim, and relax. The local community is struggling to keep up with demand, and the environment is suffering. The shoreline is also receding by 1.21 meters per year because of climate change and rising sea levels.
              </p>
              <p>
                This is not just a problem for this beach; it is a problem for tourism everywhere. The industry is growing rapidly and putting pressure on local communities and the environment. This pressure contributes to pollution, habitat destruction, cultural erosion, and conflict between tourists and local residents. But it does not have to be this way.
              </p>
              <p>
                The purpose of this blog is to highlight the challenges of the tourism industry and explore how AI can help us create a better, more sustainable future for tourism.
              </p>

              <section id="arriving">
                <h2><span className="section-number">01</span> The Problem</h2>
                <p>
                  Tourism is a major contributor to the global economy, but it also has significant negative impacts on the environment and local communities. The tourism industry is responsible for 5.2 gigatons of global greenhouse gas emissions, which worsen climate change and contribute to rising global temperatures. As a result, ice caps are melting, sea levels are rising, and extreme weather events are becoming more frequent. Tourism also generates waste, including single-use plastics. This waste degrades the destinations we enjoy, worsens living conditions for locals, and contributes to the eventual loss of these places for future generations.
                </p>
                <p>
                  Cultural erosion is another major issue. Tourism can lead to the commodification of local cultures, in which traditions and customs are altered or lost to cater to tourists’ expectations. This can result in the loss of cultural identity and heritage, as well as the exploitation of local communities for profit. In some cases, tourism can also displace residents when land is taken over for tourist development or locals are priced out of their own communities, leading to conflict.
                </p>
                <p>
                  Several root causes contribute to these problems, including industry inefficiencies and unsustainable practices such as unoptimized travel routes, overtourism in popular destinations, and limited opportunities for local communities to prevent cultural erosion.
                </p>
                <Figure
                  className="airplane-figure"
                  src={sustainableTourismImages.Airplane}
                  alt="Airplane from the World Economic Forum article on sustainable aviation"
                  caption={
                    <>
                      <strong>Figure 2.</strong> <cite>Sustainable aviation</cite>.{" "}
                      <em>Note.</em> Photograph from “Artificial intelligence can make
                      aviation more sustainable,” by{" "}
                      <a href="https://www.weforum.org/stories/emerging-technologies/3-ways-ai-can-revolutionize-sustainable-aviation">
                        Erzan et al. (2023)
                      </a>
                      , World Economic Forum.
                    </>
                  }
                />
              </section>

              <section id="small-choices">
                <h2><span className="section-number">02</span> What can be done?</h2>
                <p>
                  The industry as a whole can take steps to reduce its environmental impact. In particular, AI may help accelerate the development of sustainable aviation fuels (SAFs), improve aircraft designs, reduce contrail formation (the white lines trailing planes), and optimize travel routes. These measures could reduce emissions from aviation fuel consumption by approximately 35%.
                </p>
                <p>
                  Additionally, AI can help reduce overtourism by recommending less crowded destinations and activities and helping to manage visitor flows in popular areas through sensors. It can also guide tourists toward more sustainable choices, such as dining at environmentally friendly local restaurants, and suggest small steps they can take to reduce their impact. In this way, AI can help limit tourism’s negative effects on local communities and the environment while improving travelers’ experiences.
                </p>
                <p>
                  Finally, AI can help empower local communities by providing tools and resources to create experiences and services that appeal to tourists while preserving cultural heritage. These could include experiences unique to local areas, developed through augmented reality (AR) and virtual reality (VR); games that teach local history; and chatbots that help tourists learn about and connect with cultural artifacts. By using AI in this way, local communities can benefit economically from sharing cultural experiences while preserving their cultural identity and heritage.
                </p>
                <Figure
                  className="reddit-figure"
                  src={sustainableTourismImages.madridVrTourism}
                  alt="Tourists in Madrid wearing virtual reality headsets"
                  caption={
                    <>
                      <strong>Figure 3.</strong>{" "}
                      <cite>Tourists in Madrid wearing virtual reality headsets</cite>.{" "}
                      <em>Note.</em> Image from r/mildlyinteresting on Reddit (n.d.).
                    </>
                  }
                />
              </section>

              <section id="leave-room">
                <h2><span className="section-number">03</span> Conclusion</h2>
                <p>
                  Tourism can enrich economies and connect people, but it can also put pressure on communities and the environment. Used thoughtfully, AI can help make travel more efficient, reduce overtourism, and support local communities in preserving their heritage while sharing in tourism’s economic benefits. These approaches are a starting point, not a complete solution, toward an industry that benefits visitors and residents while protecting the environment for future generations.
                </p>
                <p>
                  The need for change is urgent, and travelers have a role in it. Consider how your choices affect the places you visit, then go beyond being a tourist: advocate for industry-wide improvements and help show why sustainable tourism matters economically and environmentally. The future of tourism is ours to shape.
                </p>
              </section>

              <References />
            </article>
          </div>
        </div>
      </main>
      <footer className="site-footer">
        <p className="footer-note">Thoughtful travel · Sustainable Tourism</p>
        <p className="footer-copyright">Ethan Jeng © 2026. All rights reserved.</p>
        <a className="back-top" href="#top">Back to top ↑</a>
      </footer>
    </div>
  );
}

export default App;
