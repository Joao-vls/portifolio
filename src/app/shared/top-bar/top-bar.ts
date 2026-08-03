import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-top-bar',
  imports: [],
  templateUrl: './top-bar.html',
  styleUrl: './top-bar.css',
})
export class TopBar {
  @Input() brandName: string = 'JOÃO VITOR LEITE';
  @Input() navItems: string[] = [
    'Sites',
    'Modelagem 3D',
    'Manutençoes e suporte',
    'Banners e logos',
  ];
  @Input() activeItem: string = 'Sites';

  @Output() itemSelected = new EventEmitter<string>();

  onSelectItem(item: string) {
    this.activeItem = item;
    this.itemSelected.emit(item);
  }
}