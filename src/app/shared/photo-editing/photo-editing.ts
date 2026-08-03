import {
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  ViewChild,
  signal,
  inject,
  PLATFORM_ID
} from '@angular/core';

import {
  CommonModule,
  isPlatformBrowser
} from '@angular/common';

interface PhotoProject {
  title: string;
  image: string;
}

@Component({
  selector: 'app-photo-editing',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './photo-editing.html',
  styleUrl: './photo-editing.css'
})
export class PhotoEditing implements AfterViewInit {

  private platformId = inject(PLATFORM_ID);

  @ViewChild('galleryContainer')
  gallery!: ElementRef<HTMLElement>;

  selectedImage = signal<string | null>(null);
  showNavigation = signal<boolean>(false);

  // Lista única unificada de projetos
  projects: PhotoProject[] = [
    { title: 'Banner evento naeeijan', image: 'imagens/naeeijan.jpg' },
    { title: 'Banner visita ifnmg', image: 'imagens/vtdiamantina.jpg' },
    { title: 'Banner usado no palco desfile 2024', image: 'imagens/bannerdepalco.jpg' },
    { title: 'Logo 01', image: 'imagens/logoexemplo.jpg' },
    { title: 'Logo 02', image: 'imagens/logoexemplo2.jpg' },
    { title: 'Logo 03', image: 'imagens/logoexemplo3.jpg' },
    { title: 'Diplomas para secretária.jpg', image: 'imagens/diplomasme.jpg' },
    { title: 'croqui.jpg', image: 'imagens/croqui.jpg' },
    { title: 'portal.jpg', image: 'imagens/portal.jpg' }
  ];

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    setTimeout(() => {
      this.updateNavigation();
    });
  }

  @HostListener('window:resize')
  onResize(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    this.updateNavigation();
  }

  private updateNavigation(): void {
    const element = this.gallery?.nativeElement;
    if (!element) return;

    // Define se deve exibir as setas caso o conteúdo ultrapasse a largura visível
    this.showNavigation.set(element.scrollWidth > element.clientWidth);
  }

  openImage(image: string): void {
    this.selectedImage.set(image);
    if (isPlatformBrowser(this.platformId)) {
      document.body.style.overflow = 'hidden';
    }
  }

  closeImage(): void {
    this.selectedImage.set(null);
    if (isPlatformBrowser(this.platformId)) {
      document.body.style.overflow = '';
    }
  }

  scrollLeft(): void {
    const element = this.gallery?.nativeElement;
    if (!element) return;

    element.scrollBy({ left: -800, behavior: 'smooth' });
  }

  scrollRight(): void {
    const element = this.gallery?.nativeElement;
    if (!element) return;

    element.scrollBy({ left: 800, behavior: 'smooth' });
  }
}