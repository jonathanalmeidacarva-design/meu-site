import { Play } from 'lucide-react'
import { InstagramIcon, TwitterIcon, YoutubeIcon, FacebookIcon } from '@/components/social-icons'

const linkGroups = [
  {
    title: 'Plataforma',
    links: ['Início', 'Catálogo', 'Planos', 'Novidades'],
  },
  {
    title: 'Suporte',
    links: ['Central de Ajuda', 'Contato', 'Dispositivos', 'Status'],
  },
  {
    title: 'Legal',
    links: ['Política de Privacidade', 'Termos de Uso', 'Cookies', 'Reembolso'],
  },
]

const socials = [
  { icon: InstagramIcon, label: 'Instagram' },
  { icon: TwitterIcon, label: 'Twitter' },
  { icon: YoutubeIcon, label: 'YouTube' },
  { icon: FacebookIcon, label: 'Facebook' },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-5">
          <div className="col-span-2">
            <a href="#home" className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Play className="h-4 w-4 fill-current" />
              </span>
              <span className="text-lg font-extrabold tracking-tight">
Dorama<span className="text-primary"> Web</span>
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              A maior biblioteca de doramas da Ásia. Assista quando e onde
              quiser, sem anúncios.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href="#"
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-secondary text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {linkGroups.map((group) => (
            <div key={group.title}>
              <h4 className="mb-4 text-sm font-semibold">{group.title}</h4>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Dorama Web. Todos os direitos
            reservados.
          </p>
          <p className="text-sm text-muted-foreground">
            Feito para quem ama doramas.
          </p>
        </div>
      </div>
    </footer>
  )
}
