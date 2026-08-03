import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

interface OfferectService {
  id: number;
  title: string;
  description: string;
  image: string;
}

@Component({
  selector: 'app-other-services',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './other-services.html',
  styleUrl: './other-services.css'
})
export class OtherServices {
  
  services: OfferectService[] = [
    {
      id: 1,
      title: 'Instalação de Redes',
      description: 'Configuração estruturada de roteadores, switches, cabeamento e redes Wi-Fi corporativas ou residenciais com máxima segurança.',
      image: 'imagens/redes.jpg'
    },
    {
      id: 2,
      title: 'Configuração de Impressora',
      description: 'Instalação de drivers, compartilhamento de impressoras na rede local e calibração para perfeito funcionamento.',
      image: 'imagens/impressora.jpg'
    },
    {
      id: 3,
      title: 'Manutenção de Computadores',
      description: 'Formatação, limpeza interna preventiva, troca de hardware (SSD, memória), remoção de vírus e otimização de sistema.',
      image: 'imagens/manucom.jpg'
    }
  ];

  // Signal que gerencia o serviço atualmente em destaque na tela principal
  activeService = signal<OfferectService>(this.services[0]);

  selectService(service: OfferectService): void {
    this.activeService.set(service);
  }
}