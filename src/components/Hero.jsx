export default function Hero() {
  return (
    <section id="about" className="hero">
      <div className="hero-text">
        <h1>
          Hi! My name is <b>John Christopher P. Odtohan.</b>
        </h1>
        <p className="hero-bio">
          I am a BSIT student currently studying at STI San Jose Del Monte
          Branch. I am passionate about learning web development and improving my
          programming skills. I enjoy creating simple yet functional websites
          and continuously exploring new technologies that can help me grow as a
          future developer.
        </p>
      </div>
      <div className="hero-image">
        <img src="/2x2.jpg" alt="John Christopher" width={100} />
      </div>
    </section>
  );
}
