import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { HeaderComponent } from '../../../component/layout/header/header.component';
import { SidebarComponent } from '../../../component/layout/sidebar/sidebar.component';
import { FooterComponent } from '../../../component/layout/footer/footer.component';
import { AuthService } from '../../../services/auth.service';
import { ChartData } from 'chart.js';

@Component({
  selector: 'app-hr-dashboard',
  standalone: true,
  imports: [CommonModule, HeaderComponent, SidebarComponent, FooterComponent],
  templateUrl: './hr-dashboard.component.html',
  styleUrls: ['./hr-dashboard.component.css']
})
export class HrDashboardComponent implements OnInit {
  userRole: string = '';
  userName: string = '';

  // Dashboard Stats
  stats = {
    totalEmployees: 245,
    activeEmployees: 238,
    pendingLeaves: 12,
    openPositions: 8
  };

  // Recent Activities
  recentActivities = [
    { icon: 'person_add', text: 'New employee onboarded - John Doe', time: '2 hours ago' },
    { icon: 'event', text: 'Leave approved for Jane Smith', time: '4 hours ago' },
    { icon: 'work', text: 'New position opened - Senior Developer', time: '1 day ago' },
    { icon: 'update', text: 'Employee details updated - Mike Johnson', time: '2 days ago' }
  ];

  // Pending Tasks
  pendingTasks = [
    { title: 'Review leave requests', count: 12 },
    { title: 'Interview schedules', count: 5 },
    { title: 'Onboarding documents', count: 3 },
    { title: 'Performance reviews', count: 8 }
  ];

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.userRole = this.authService.getUserRole() || 'HR';
    this.userName = this.authService.getUsername() || 'User';
  }
  addEmployee() {
    console.log('Navigate to Add Employee');
  }

  viewLeaveRequests() {
    console.log('View Leave Requests');
  }

  viewJobOpenings() {
    console.log('View Job Openings');
  }

  viewEmployeeList() {
    console.log('View Employee List');
  }

  viewAttendance() {
    console.log('View Attendance');
  }
   attendanceLabels = ['Present', 'Absent', 'On Leave'];
  attendanceData: ChartData<'pie'> = {
    labels: this.attendanceLabels,
    datasets: [
      {
        data: [120, 10, 5],
        backgroundColor: ['#4caf50', '#f44336', '#ff9800'],
      }
    ]
  };

  // Upcoming birthdays & anniversaries
  upcomingEvents = [
    { name: 'John Doe', type: 'Birthday', date: new Date('2026-01-05') },
    { name: 'Anna Smith', type: 'Work Anniversary', date: new Date('2026-01-08') },
  ];

  // Notifications
  notifications = [
    { text: 'Leave request pending for John', time: new Date() },
    { text: 'Payroll report ready', time: new Date() },
  ];

  // KPI Bar Chart
  kpiLabels = ['Completed Tasks', 'Pending Tasks'];
  kpiData: ChartData<'bar'> = {
    labels: this.kpiLabels,
    datasets: [
      {
        label: 'Tasks',
        data: [80, 20],
        backgroundColor: ['#4caf50', '#f44336']
      }
    ]
  };

  // HR Reports actions
  downloadReport(type: string) {
    console.log(`Downloading ${type} report`);
  }

  // Team Overview
  teams = [
    { department: 'Engineering', count: 40 },
    { department: 'HR', count: 10 },
    { department: 'Sales', count: 25 },
    { department: 'Marketing', count: 15 },
  ];
}

