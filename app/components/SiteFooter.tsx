import Link from "next/link";
import { site } from "../site";

export default function SiteFooter() {
  return (
    <footer className="nh-footer">
      <div className="nh-footer-top">
        <div>
          <div className="nh-footer-brand">Nader Hemine</div>
          <div className="nh-footer-role">{site.role}</div>
          <p>{site.tagline}</p>
        </div>
        <div>
          <div className="nh-footer-title">Navegação</div>
          <div className="nh-footer-col">
            <Link href="/#inicio">Home</Link>
            <Link href="/#sobre">Sobre</Link>
            <Link href="/#clinica">Clínica</Link>
            <Link href="/blogs">Blog</Link>
            <Link href="/#contato">Contato</Link>
          </div>
        </div>
        <div>
          <div className="nh-footer-title">Contato</div>
          <div className="nh-footer-col">
            <a href={site.whatsappContato.href} target="_blank" rel="noopener">
              Whatsapp: {site.whatsappContato.label}
            </a>
            <a href={site.telefone.href}>Telefone: {site.telefone.label}</a>
            <span>{site.address[0]}</span>
            <span>{site.address[1]}</span>
          </div>
        </div>
        <div>
          <div className="nh-footer-title">Redes</div>
          <div className="nh-footer-col">
            <a href={site.instagram} target="_blank" rel="noopener">
              {site.instagramHandle}
            </a>
            <a href={site.facebook} target="_blank" rel="noopener">
              Facebook
            </a>
          </div>
        </div>
      </div>
      <div className="nh-footer-bottom">
        <span>
          © {new Date().getFullYear()} {site.name} · {site.role}
        </span>
        <span>Conceito de redesign · Todos os direitos reservados</span>
      </div>
    </footer>
  );
}
