import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AlertService } from './../../../services/alert.service';

@Component({
  selector: 'app-alert',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div *ngIf="alertService.message" class="alert" [ngClass]="alertService.type">
      {{ alertService.message }}
    </div>
  `,
  styles: [`
    .alert { padding: 10px; margin-top: 10px; border-radius: 4px; }
    .success { background-color: #d4edda; color: #155724; }
    .error { background-color: #f8d7da; color: #721c24; }
  `]
})
export class AlertComponent {
  constructor(public alertService: AlertService) {}
}
