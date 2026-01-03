import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../services/auth.service';
import { Router } from '@angular/router';
import { HeaderComponent } from '../../../component/layout/header/header.component';
import { SidebarComponent } from '../../../component/layout/sidebar/sidebar.component';
import { FooterComponent } from '../../../component/layout/footer/footer.component';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-employee-dashboard',
  standalone: true,
  imports: [CommonModule, HeaderComponent, SidebarComponent,FooterComponent,FormsModule],
  templateUrl: './employee-dashboard.component.html',
  styleUrls: ['./employee-dashboard.component.css']
})
export class EmployeeDashboardComponent implements OnInit {
  userName: string = '';
  greetingText: string = '';
  stats = [
    {
      title: 'Present Days',
      value: 20,
      color: 'purple',
      icon: 'event_available'
    },
    {
      title: 'Leaves Taken',
      value: 6.5,
      color: 'blue',
      icon: 'exit_to_app'
    },
    {
      title: 'Remaining Leaves',
      value: 3.5,
      color: 'green',
      icon: 'check_circle'
    },
    {
      title: 'New Tickets',
      value: 5,
      color: 'orange',
      icon: 'support_agent'
    }
  ];
  notifications = [
    'Payroll processed',
    'Holiday list updated'
  ];
  today = new Date().getDate();
  month = new Date().getMonth();
  year = new Date().getFullYear();

  weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  days: number[] = [];
  emptyDays: number[] = [];

  monthName = new Date(this.year, this.month).toLocaleString('default', {
    month: 'long'
  });

  ngOnInit(): void {
    this.setGreeting();
    this.setUserName();
    this.generateCalendar();
  }
  setGreeting() {
    const hour = new Date().getHours();
    if (hour < 12) {
      this.greetingText = 'Good Morning';
    } else if (hour < 17) {
      this.greetingText = 'Good Afternoon';
    } else {
      this.greetingText = 'Good Evening';
    }
  }

  setUserName() {
    this.userName = 'Banner';
    this.userName = this.userName.split(' ')[0];
  }
  generateCalendar() {
    const firstDay = new Date(this.year, this.month, 1).getDay();
    const totalDays = new Date(this.year, this.month + 1, 0).getDate();

    this.emptyDays = Array(firstDay).fill(0);
    this.days = Array.from({ length: totalDays }, (_, i) => i + 1);
  }
  showPunchModal = false;

  punchTime: Date = new Date();
  punchWorkType = 'Work From Home';
  punchIP = '49.36.46.117';
  isWFH: boolean = false;

  isLoading = false;
  showToast = false;
  toastMessage = '';

  openPunchModal() {
    this.showPunchModal = true;
  }

  closePunchModal() {
    this.showPunchModal = false;
    this.isLoading = false;
  }

  doPunchIn() {
    this.isLoading = true;

    // Simulate server request
    setTimeout(() => {
      this.isLoading = false;
      this.showPunchModal = false;  // Close modal automatically

      // Show toast notification
      this.toastMessage = 'Signed in successfully!';
      this.showToast = true;

      // Hide toast after 3 seconds
      setTimeout(() => this.showToast = false, 3000);
    }, 2000);
  }

  cancelPunchIn() {
    this.showPunchModal = false;
    alert('Punch in cancelled.');
  }
}
