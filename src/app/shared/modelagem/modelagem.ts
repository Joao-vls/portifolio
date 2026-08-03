import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  signal,
  Inject,
  PLATFORM_ID,
  NgZone,
  ChangeDetectorRef,
  OnInit
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

interface Model3D {
  name: string;
  url: string;
}

@Component({
  selector: 'app-modelagem-3d',
  standalone: true,
  imports: [CommonModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './modelagem.html',
  styleUrl: './modelagem.css'
})
export class Modelagem implements OnInit {
  isBrowser = signal(false);

  models: Model3D[] = [
    { name: 'Oculos', url: '/oculos.glb' },
    { name: 'Prototipo cardiosensor', url: '/plac.glb' },
    { name: 'Januaria', url: '/januaria.glb' },
    { name: 'fonte', url: '/januariafonte.glb' },
  ];

  selectedModel = signal<Model3D>(this.models[0]);

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private ngZone: NgZone,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.ngZone.run(() => {
        this.isBrowser.set(true);
        this.cdr.detectChanges();
      });
    }
  }

  selectModel(model: Model3D): void {
    if (this.selectedModel().url === model.url) return;
    
    this.ngZone.run(() => {
      this.selectedModel.set(model);
      this.cdr.detectChanges();
    });
  }
}