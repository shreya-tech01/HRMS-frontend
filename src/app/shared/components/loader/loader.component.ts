import { Component } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { LoaderService } from './../../../services/loader.service';

@Component({
  selector: 'app-loader',
  standalone: true,
  imports: [CommonModule, AsyncPipe],
  template: `
    <div *ngIf="loader.loading | async" class="loader-overlay">
      <div class="spinner"></div>
    </div>
  `,
  styles: [`
    .loader-overlay {
      position: fixed;
      top:0; left:0; right:0; bottom:0;
      background: rgba(0,0,0,0.3);
      display:flex; justify-content:center; align-items:center;
      z-index: 9999;
    }
    .spinner {
      border: 6px solid #f3f3f3;
      border-top: 6px solid #007bff;
      border-radius: 50%;
      width: 40px;
      height: 40px;
      animation: spin 1s linear infinite;
    }
    @keyframes spin {0% {transform: rotate(0deg);} 100% {transform: rotate(360deg);}}
  `]
})
export class LoaderComponent {
  constructor(public loader: LoaderService) {}
}
