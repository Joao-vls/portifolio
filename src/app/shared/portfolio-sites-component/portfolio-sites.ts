import { Component } from '@angular/core';

interface SiteProject {
  title: string;
  description: string;
  media: string;
  route: string;
}

@Component({
  selector: 'app-portfolio-sites',
  standalone: true,
  imports: [],
  templateUrl: './portfolio-sites.html',
  styleUrl: './portfolio-sites.css',
})
export class PortfolioSites {
  activeCardIndex: number | null = null;

  projects: SiteProject[] = [
    {
      title: 'Loja de Óculos',
      description: 'pagina moderna com animações e catálogo.',
      media: 'videos/siteotica.mp4',
      route: 'https://oticasite.vercel.app',
    },
    {
      title: 'Protótipo Gestão de Negócios',
      description:
        'frontend de aplicaçao focada em gestão de negócios. Possui painel financeiro interativo em dark mode com gráficos, controle de caixa e vendas.',
      media: 'videos/erpcelular.mp4',
      route: 'https://erplojacelular.vercel.app/',
    },
    {
      title: 'Clínica',
      description:
        'Website institucional desenvolvido para o nicho de saúde. Apresenta especialidades de forma interativa e fluxo intuitivo.',
      media: 'videos/clinica2.mp4',
      route: 'https://clinica-frontmodelo-dois.vercel.app/',
    },
    {
      title: 'Protótipo Gráfica',
      description:
        'Landing page institucional com foco em conversão, transições estilo papel rasgado e formulário para orçamentos.',
      media: 'videos/grafica.mp4',
      route: 'https://graficafrontend.vercel.app/',
    },
  ];

  togglePreview(index: number, event: Event): void {
    event.stopPropagation();
    this.activeCardIndex = this.activeCardIndex === index ? null : index;
  }

  isVideo(src: string): boolean {
    return (
      src.endsWith('.mp4') ||
      src.endsWith('.webm') ||
      src.endsWith('.mov')
    );
  }
}