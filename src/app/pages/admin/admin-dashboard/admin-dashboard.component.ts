import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatCardModule } from '@angular/material/card';
import { AuthService } from '../../../services/auth.service';
import { Router } from '@angular/router';
import { NgChartsModule } from 'ng2-charts';
import { ChartOptions, ChartData } from 'chart.js';
import { HeaderComponent } from '../../../component/layout/header/header.component';
import { FooterComponent } from '../../../component/layout/footer/footer.component';
import { SidebarComponent } from '../../../component/layout/sidebar/sidebar.component';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatToolbarModule,
    MatSidenavModule,
    MatButtonModule,
    MatIconModule,
    MatListModule,
    MatCardModule,
    NgChartsModule,
    HeaderComponent,
    FooterComponent,
    SidebarComponent
  ],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.css'
})
export class AdminDashboardComponent {
  openMenu: string | null = null;
  constructor(private authService: AuthService, private router: Router) { }

  toggleMenu(menu: string) {
    if (this.openMenu === menu) {
      this.openMenu = '';
    } else {
      this.openMenu = menu;
    }
  }
  dropdownOpen = false;

  role: string | null = '';

  ngOnInit() {
    this.role = localStorage.getItem('role');
  }

  toggleDropdown() {
    this.dropdownOpen = !this.dropdownOpen;
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
  @HostListener('document:click', ['$event'])
  clickOutside(event: Event) {
    const target = event.target as HTMLElement;
    if (!target.closest('.user-profile')) {
      this.dropdownOpen = false;
    }
  }
  salesChartData: ChartData<'bar'> = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [
      {
        label: 'Income',
        data: [40, 28, 45, 80, 85, 90, 78, 80, 82, 88, 20, 80],
        backgroundColor: '#ff7f32',
        borderRadius: 10,
        barThickness: 20,
      },
      {
        label: 'Expenses',
        data: [20, 18, 25, 40, 30, 35, 38, 40, 35, 30, 15, 30],
        backgroundColor: '#e5e7eb',
        borderRadius: 10,
        barThickness: 20,
      }
    ]
  };
  salesChartOptions: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: {
        beginAtZero: true,
        grid: { color: '#f3f4f6' },
        ticks: { color: '#6b7280', stepSize: 20 }
      },
      x: {
        grid: { display: false },
        ticks: { color: '#6b7280' }
      }
    },
    plugins: {
      legend: {
        labels: { color: '#374151', padding: 20 }
      }
    }
  };
}
