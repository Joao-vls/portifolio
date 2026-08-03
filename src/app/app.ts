import { Component, HostListener, signal } from '@angular/core';
import { TopBar } from "./shared/top-bar/top-bar";
import { PortfolioSites } from "./shared/portfolio-sites-component/portfolio-sites";
import { Modelagem } from "./shared/modelagem/modelagem";
import { PhotoEditing } from "./shared/photo-editing/photo-editing";
import { OtherServices } from "./shared/other-services/other-services";
import { ContactBar } from "./shared/contact-bar/contact-bar";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TopBar, PortfolioSites, Modelagem, PhotoEditing, OtherServices, ContactBar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('portifolio');

  // Itens exatamente iguais aos definidos na TopBar
  navItems: string[] = [
    'Sites',
    'Banners e logos',
    'Manutençoes e suporte',
    'Modelagem 3D',
  ];

  activeNavItem: string = 'Sites';

  // Mapeamento atualizado para corresponder aos IDs das seções no HTML
  private sectionMap: { [key: string]: string } = {
    'Sites': 'section-sites',
    'Modelagem 3D': 'section-modelagem',
    'Manutençoes e suporte': 'section-servicos',
    'Banners e logos': 'section-video'
  };

  onItemSelected(item: string) {
    this.activeNavItem = item;
    const sectionId = this.sectionMap[item];
    if (sectionId) {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    const scrollPosition = window.scrollY + 150;

    for (const item of this.navItems) {
      const sectionId = this.sectionMap[item];
      const element = document.getElementById(sectionId);
      
      if (element) {
        const top = element.offsetTop;
        const height = element.offsetHeight;

        if (scrollPosition >= top && scrollPosition < top + height) {
          this.activeNavItem = item;
          break;
        }
      }
    }
  }
}