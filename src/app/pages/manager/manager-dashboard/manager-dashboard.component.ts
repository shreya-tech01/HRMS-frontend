import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from '../../../component/layout/header/header.component';
import { SidebarComponent } from '../../../component/layout/sidebar/sidebar.component';
import { FooterComponent } from '../../../component/layout/footer/footer.component';
@Component({
  selector: 'app-manager-dashboard',
  standalone: true,
  imports: [CommonModule, HeaderComponent, SidebarComponent ,FooterComponent],
  templateUrl: './manager-dashboard.component.html',
  styleUrls: ['./manager-dashboard.component.css']
})
export class ManagerDashboardComponent implements OnInit, OnDestroy {
  isManagerView = true;
  userName = 'Steve Rogers';
  greetingText = 'Good Evening';
  currentTime: string = '';

  activeTab: 'status' | 'designation' | 'department' = 'status';

  private intervalId: any;

  ngOnInit(): void {
    this.updateGreetingAndTime();
    this.intervalId = setInterval(() => this.updateTime(), 1000);
  }

  ngOnDestroy(): void {
    if (this.intervalId) clearInterval(this.intervalId);
  }

  private updateGreetingAndTime(): void {
    const now = new Date();
    const hour = now.getHours();
    this.greetingText = hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening';
    this.updateTime();
  }

  private updateTime(): void {
    const now = new Date();
    this.currentTime = now.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  }

  toggleView() {
    this.isManagerView = !this.isManagerView;
  }

  setActiveTab(tab: 'status' | 'designation' | 'department') {
    this.activeTab = tab;
  }
  employeeStats = [
    { label: 'Probation', value: 10, color: '#007bff' },
    { label: 'Permanent', value: 70, color: '#28a745' },
    { label: 'Terminated', value: 20, color: '#dc3545' },
  ];

}