import Image from "next/image";
import Link from "next/link";
import PostCard from "./components/PostCard";
import WhatsAppIcon from "./components/WhatsAppIcon";
import {
  copy,
  gallery,
  instagramPosts,
  posts,
  site,
  testimonials,
} from "./site";

export default function Home() {
  return (
    <>
      <section id="inicio" className="nh-hero-section">
        <div className="nh-hero">
          <div>
            <div className="nh-eyebrow nh-hero-eyebrow" data-reveal>
              {copy.hero.eyebrow}
            </div>
            <h1 className="nh-h1" data-reveal>
              Tratamento de Canal <em>não precisa ser um pesadelo</em>
            </h1>
            <p className="nh-hero-lead" data-reveal>
              {copy.hero.lead}
            </p>
            <div className="nh-hero-actions" data-reveal>
              <a
                className="nh-cta nh-cta--gold"
                href={site.whatsapp}
                target="_blank"
                rel="noopener"
              >
                <WhatsAppIcon />
                Enviar mensagem
              </a>
              <a className="nh-cta nh-cta--outline" href="#sobre">
                Sobre o Dr. Nader Hemine
              </a>
            </div>
            <ul className="nh-hero-stats" data-reveal>
              {copy.hero.pillars.map((pillar) => (
                <li key={pillar}>{pillar}</li>
              ))}
            </ul>
          </div>

          <div className="nh-hero-portrait" data-reveal>
            <div className="nh-hero-frame" />
            <div className="nh-imgzoom nh-hero-photo">
              <Image
                src="/assets/dr-nader.jpg"
                alt="Dr. Nader Hemine"
                width={2400}
                height={1600}
                priority
                sizes="(max-width: 900px) 92vw, 46vw"
              />
            </div>
            <div className="nh-hero-badge nh-float" data-parallax="0.05">
              <strong>{site.name}</strong>
              <span>{site.role}</span>
            </div>
            <Image
              className="nh-hero-seal"
              src="/assets/seal.png"
              alt=""
              width={80}
              height={80}
            />
          </div>
        </div>
      </section>

      <section id="endodontia" className="nh-dark nh-section">
        <div className="nh-measure-center">
          <div
            className="nh-eyebrow nh-eyebrow--center nh-eyebrow--light nh-mb-26"
            data-reveal
          >
            {copy.quando.eyebrow}
          </div>
          <h2 className="nh-quote" data-reveal>
            {copy.quando.title}
          </h2>
          <ol className="nh-pillars">
            {copy.quando.items.map((item, i) => (
              <li className="nh-pillar" key={item} data-reveal>
                <span className="nh-pillar-num">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p>{item}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="casos" className="nh-section nh-white nh-reasons">
        <div className="nh-wrap">
          <div className="nh-measure-680">
            <div className="nh-eyebrow nh-mb-22" data-reveal>
              {copy.casos.eyebrow}
            </div>
            <h2 className="nh-h2 nh-h2--lg" data-reveal>
              {copy.casos.title}
            </h2>
          </div>
          <div className="nh-posts">
            {posts.slice(0, 3).map((post) => (
              <PostCard key={post.slug} post={post} theme="light" />
            ))}
          </div>
          <div className="nh-posts-footer" data-reveal>
            <Link className="nh-cta nh-cta--gold nh-posts-cta" href="/blogs">
              Ver todos os casos
            </Link>
          </div>
        </div>
      </section>

      <section id="clinica" className="nh-section">
        <div className="nh-wrap nh-split nh-split--endo">
          <div className="nh-split-media nh-imgzoom" data-reveal>
            <Image
              src="/assets/microscope-monitor.jpg"
              alt="Microscópio operatório da clínica"
              fill
              sizes="(max-width: 900px) 100vw, 45vw"
            />
            <div className="nh-inner-frame" />
          </div>
          <div>
            <div className="nh-eyebrow nh-mb-24" data-reveal>
              {copy.clinica.eyebrow}
            </div>
            <h2 className="nh-h2 nh-h2--lg" data-reveal>
              {copy.clinica.title}
            </h2>
            <p className="nh-body nh-body--lg nh-mt-26" data-reveal>
              {copy.clinica.subtitle}
            </p>
            {copy.clinica.paragraphs.map((text) => (
              <p
                key={text}
                className="nh-body nh-body--lg nh-mt-18"
                data-reveal
              >
                {text}
              </p>
            ))}
            <a
              className="nh-cta nh-cta--outline nh-clinic-cta"
              data-reveal
              href={site.maps}
              target="_blank"
              rel="noopener"
            >
              Chegar
            </a>
          </div>
        </div>

        <div className="nh-wrap nh-gallery-block">
          <div className="nh-gallery">
            {gallery.map((cell) => (
              <figure
                key={cell.src}
                className={`nh-imgzoom ${cell.cls}`}
                data-reveal
              >
                <Image src={cell.src} alt={cell.alt} fill sizes={cell.sizes} />
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="nh-feature">
        <div className="nh-feature-bg" data-parallax="0.14">
          <Image
            src="/assets/microscope-close.jpg"
            alt=""
            fill
            sizes="100vw"
          />
        </div>
        <div className="nh-feature-scrim" />
        <div className="nh-feature-inner">
          <div className="nh-feature-copy">
            <div className="nh-eyebrow nh-eyebrow--light nh-mb-24" data-reveal>
              {site.tagline}
            </div>
            <h2 data-reveal>{copy.chamada.title}</h2>
            <div className="nh-mt-36" data-reveal>
              <a
                className="nh-cta nh-cta--gold nh-cta--wide"
                href={site.whatsapp}
                target="_blank"
                rel="noopener"
              >
                <WhatsAppIcon />
                {copy.chamada.cta}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="avaliacoes" className="nh-white nh-section">
        <div className="nh-wrap">
          <div className="nh-measure-narrow">
            <div className="nh-eyebrow nh-eyebrow--center nh-mb-22" data-reveal>
              {copy.avaliacoes.eyebrow}
            </div>
            <h2 className="nh-h2" data-reveal>
              {copy.avaliacoes.title}
            </h2>
          </div>
          <div className="nh-grid-cards">
            {testimonials.slice(0, 6).map((item) => (
              <figure
                key={item.author}
                className="nh-card nh-testimonial"
                data-reveal
              >
                <div className="nh-stars" aria-label="5 de 5 estrelas">
                  ★★★★★
                </div>
                <blockquote>{item.quote}</blockquote>
                <figcaption>
                  <strong>{item.author}</strong> · Avaliação no Google
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="sobre" className="nh-section">
        <div className="nh-wrap nh-split nh-split--about">
          <div className="nh-hero-portrait" data-reveal>
            <div className="nh-about-frame" />
            <div className="nh-imgzoom nh-about-photo">
              <Image
                src="/assets/dr-standing.jpg"
                alt="Dr. Nader Hemine na clínica"
                width={1600}
                height={2400}
                sizes="(max-width: 900px) 92vw, 40vw"
              />
            </div>
          </div>
          <div>
            <div className="nh-eyebrow nh-mb-24" data-reveal>
              {copy.sobre.eyebrow}
            </div>
            <h2 className="nh-h2 nh-h2--lg" data-reveal>
              {copy.sobre.title}
            </h2>
            <p className="nh-body nh-body--lg nh-mt-26" data-reveal>
              {copy.sobre.subtitle}
            </p>
            {copy.sobre.paragraphs.map((text) => (
              <p
                key={text}
                className="nh-body nh-body--lg nh-mt-18"
                data-reveal
              >
                {text}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="nh-white nh-section nh-section--ig">
        <div className="nh-wrap">
          <div className="nh-ig-head">
            <div>
              <div className="nh-eyebrow nh-mb-18" data-reveal>
                Instagram
              </div>
              <h2 className="nh-h2 nh-h2--ig" data-reveal>
                {copy.instagram.title}
              </h2>
            </div>
            <a
              className="nh-cta nh-cta--dark nh-ig-cta"
              data-reveal
              href={site.instagram}
              target="_blank"
              rel="noopener"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle
                  cx="17.5"
                  cy="6.5"
                  r="1"
                  fill="currentColor"
                  stroke="none"
                />
              </svg>
              {site.instagramHandle}
            </a>
          </div>
          <div className="nh-ig-grid">
            {instagramPosts.map((post) => (
              <a
                key={post.src}
                className="nh-ig-cell nh-imgzoom"
                href={site.instagram}
                target="_blank"
                rel="noopener"
                data-reveal
              >
                <Image
                  src={post.src}
                  alt={post.alt}
                  fill
                  sizes="(max-width: 720px) 50vw, 280px"
                />
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="contato" className="nh-section">
        <div className="nh-wrap nh-contact">
          <div>
            <div className="nh-eyebrow nh-mb-22" data-reveal>
              {copy.contato.eyebrow}
            </div>
            <h2 className="nh-h2 nh-mb-12" data-reveal>
              {copy.contato.title}
            </h2>
            <p className="nh-body nh-mb-30" data-reveal>
              {copy.contato.subtitle}
            </p>
            <div className="nh-contact-list">
              <div className="nh-contact-item" data-reveal>
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#A08349"
                  strokeWidth={1.4}
                >
                  <path d="M12 21s-7-6.4-7-11a7 7 0 0114 0c0 4.6-7 11-7 11z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
                <div>
                  <div className="nh-contact-label">Endereço</div>
                  <div className="nh-contact-value">
                    {site.address[0]}
                    <br />
                    {site.address[1]}
                  </div>
                </div>
              </div>
              <div className="nh-contact-item" data-reveal>
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#A08349"
                  strokeWidth={1.4}
                >
                  <path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014 2h3a2 2 0 012 1.7c.1.9.3 1.8.6 2.6a2 2 0 01-.5 2.1L8 9.6a16 16 0 006 6l1.2-1.1a2 2 0 012.1-.5c.8.3 1.7.5 2.6.6a2 2 0 011.7 2z" />
                </svg>
                <div>
                  <div className="nh-contact-label">Whatsapp</div>
                  <div className="nh-contact-value">
                    <a href={site.whatsappContato.href} target="_blank" rel="noopener">
                      {site.whatsappContato.label}
                    </a>
                  </div>
                  <div className="nh-contact-label nh-mt-14">
                    Telefone
                  </div>
                  <div className="nh-contact-value">
                    <a href={site.telefone.href}>{site.telefone.label}</a>
                  </div>
                </div>
              </div>
            </div>

            <div className="nh-qr" data-reveal>
              <Image
                src="/assets/qr-whatsapp.png"
                alt="QR Code para conversar no Whatsapp"
                width={96}
                height={96}
              />
              <p>{copy.contato.qr}</p>
            </div>

            <div className="nh-contact-actions" data-reveal>
              <a
                className="nh-cta nh-cta--gold nh-whatsapp"
                href={site.whatsapp}
                target="_blank"
                rel="noopener"
              >
                <WhatsAppIcon />
                {copy.chamada.cta}
              </a>
              <a
                className="nh-cta nh-cta--outline nh-whatsapp"
                href={site.maps}
                target="_blank"
                rel="noopener"
              >
                Chegar
              </a>
            </div>
          </div>

          <div className="nh-map nh-imgzoom" data-reveal>
            <Image
              src="/assets/entrance.jpg"
              alt="Entrada da clínica do Dr. Nader Hemine"
              fill
              priority
              sizes="(max-width: 900px) 100vw, 50vw"
            />
            <div className="nh-map-plate">
              <Image
                src="/assets/building.jpg"
                alt="Centro Empresarial América"
                width={229}
                height={180}
                className="nh-map-thumb"
              />
              <div>
                <strong>{site.name}</strong>
                <span>{site.role}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="nh-final">
        <Image
          className="nh-final-watermark"
          src="/assets/seal.png"
          alt=""
          width={280}
          height={280}
          data-parallax="0.08"
        />
        <div className="nh-final-inner">
          <Image
            className="nh-final-seal nh-float"
            src="/assets/seal.png"
            alt=""
            width={72}
            height={72}
            data-reveal
          />
          <h2 data-reveal>Vai ser um prazer te atender em minha clínica.</h2>
          <p data-reveal>{copy.chamada.title}</p>
          <div className="nh-final-actions" data-reveal>
            <a
              className="nh-cta nh-cta--gold"
              href={site.whatsapp}
              target="_blank"
              rel="noopener"
            >
              <WhatsAppIcon size={19} />
              {copy.chamada.cta}
            </a>
            <a className="nh-cta nh-cta--outline-light" href="#sobre">
              Sobre o Dr. Nader Hemine
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
