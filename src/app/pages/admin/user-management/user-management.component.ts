import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { AuthService } from '../../../services/auth.service';
import { AlertService } from '../../../services/alert.service';
import { HeaderComponent } from '../../../component/layout/header/header.component';
import { SidebarComponent } from '../../../component/layout/sidebar/sidebar.component';

@Component({
  selector: 'app-user-management',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterModule, HeaderComponent, SidebarComponent],
  templateUrl: './user-management.component.html',
  styleUrl: './user-management.component.css'
})
export class UserManagementComponent implements OnInit {
  activeSubMenu: string = 'user-list';

  // User List Tab
  allUsers: any[] = [];
  filteredUsers: any[] = [];
  selectedUsers: Set<string> = new Set();
  searchQuery: string = '';

  // Pagination
  currentPage: number = 1;
  recordsPerPage: number = 10;
  totalPages: number = 1;
  paginatedUsers: any[] = [];

  // Assign Role Tab
  assignRoleForm: FormGroup;
  selectedRole: string = '';
  selectedUsersForRole: Set<string> = new Set();
  searchQueryRole: string = '';
  filteredUsersForRole: any[] = [];

  // Add User Form
  addUserForm: FormGroup;
  showAddUserModal: boolean = false;

  // Edit User Form
  editUserForm: FormGroup;
  showEditUserModal: boolean = false;
  userToEdit: any = null;

  // Delete Confirmation Modal
  showDeleteModal: boolean = false;
  usersToDelete: any[] = [];

  // Common
  loading = false;
  currentUserRole: string | null = null;

  roles = ['ADMIN', 'HR', 'MANAGER', 'EMPLOYEE', 'FINANCE'];
  accountStatuses = ['ACTIVE', 'INACTIVE', 'LOCKED'];

  // Role-based available roles
  get availableRolesForAdd(): string[] {
    if (this.currentUserRole === 'ADMIN') {
      return ['HR']; // Admin can only add HR
    } else if (this.currentUserRole === 'HR') {
      return ['EMPLOYEE', 'MANAGER']; // HR can add Employee and Manager
    }
    return [];
  }

  get availableRolesForAssign(): string[] {
    if (this.currentUserRole === 'ADMIN') {
      return []; // Admin cannot change roles
    } else if (this.currentUserRole === 'HR') {
      return ['EMPLOYEE', 'MANAGER']; // HR can only assign Employee and Manager
    }
    return [];
  }

  get canChangeRoles(): boolean {
    return this.currentUserRole === 'HR'; // Only HR can change roles
  }
  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private alertService: AlertService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.addUserForm = this.fb.group({
      userName: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9]{10,}$/)]],
      role: ['', Validators.required],
      accountStatus: ['ACTIVE', Validators.required]
    });

    this.editUserForm = this.fb.group({
      userName: ['', [Validators.required, Validators.minLength(3)]],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9]{10,}$/)]],
      role: ['', Validators.required],
      accountStatus: ['', Validators.required]
    });

    this.assignRoleForm = this.fb.group({
      role: ['', Validators.required]
    });
  }

  ngOnInit() {
    this.currentUserRole = this.authService.getUserRole();
    if (this.currentUserRole === 'ADMIN') {
      this.addUserForm.patchValue({ role: 'HR' });
    }
    this.fetchAllUsers();
    this.route.queryParams.subscribe(params => {
      const tab = params['tab'];
      if (tab) {
        this.activeSubMenu = tab;
      }
    });
  }
  // Sub-menu Navigation
  switchSubMenu(subMenu: string) {
    this.activeSubMenu = subMenu;
    this.selectedUsers.clear();
    this.selectedUsersForRole.clear();
    this.searchQuery = '';
    this.searchQueryRole = '';
    // Update URL with query param
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { tab: subMenu },
      queryParamsHandling: 'merge'
    });
    if (subMenu === 'user-list') {
      this.applyFilters();
    } else if (subMenu === 'assign-role') {
      this.applyRoleFilters();
    }
  }

  // Fetch All Users
  fetchAllUsers() {
    this.loading = true;
    this.authService.getAllUsers().subscribe({
      next: (response: any) => {
        this.allUsers = Array.isArray(response) ? response : [];
        this.applyFilters();
        this.loading = false;
      },
      error: (err) => {
        this.alertService.showError('Failed to fetch users. Please try again.');
        this.loading = false;
        console.error('Error fetching users:', err);
      }
    });
  }

  // Search and Filter for User List
  applyFilters() {
    let filtered = [...this.allUsers];

    // Show only HR users if current user is Admin
    if (this.currentUserRole === 'ADMIN') {
      filtered = filtered.filter(user => user.role === 'HR');
    }
    // Filter out ADMIN and HR users if current user is HR
    else if (this.currentUserRole === 'HR') {
      filtered = filtered.filter(user => user.role !== 'ADMIN' && user.role !== 'HR');
    }

    if (this.searchQuery.trim()) {
      const query = this.searchQuery.toLowerCase();
      filtered = filtered.filter(user =>
        user.userName?.toLowerCase().includes(query) ||
        user.email?.toLowerCase().includes(query) ||
        user.phone?.includes(query) ||
        user.role?.toLowerCase().includes(query)
      );
    }

    this.filteredUsers = filtered;
    this.updatePagination();
  }

  // Search and Filter for Assign Role
  applyRoleFilters() {
    let filtered = [...this.allUsers];

    // Show only HR users if current user is Admin
    if (this.currentUserRole === 'ADMIN') {
      filtered = filtered.filter(user => user.role === 'HR');
    }
    // Filter out ADMIN and HR users if current user is HR
    else if (this.currentUserRole === 'HR') {
      filtered = filtered.filter(user => user.role !== 'ADMIN' && user.role !== 'HR');
    }

    if (this.searchQueryRole.trim()) {
      const query = this.searchQueryRole.toLowerCase();
      filtered = filtered.filter(user =>
        user.userName?.toLowerCase().includes(query) ||
        user.email?.toLowerCase().includes(query) ||
        user.phone?.includes(query) ||
        user.role?.toLowerCase().includes(query)
      );
    }

    this.filteredUsersForRole = filtered;
  }

  // Pagination
  updatePagination() {
    this.totalPages = Math.ceil(this.filteredUsers.length / this.recordsPerPage);
    if (this.currentPage > this.totalPages && this.totalPages > 0) {
      this.currentPage = this.totalPages;
    }

    const startIndex = (this.currentPage - 1) * this.recordsPerPage;
    const endIndex = startIndex + this.recordsPerPage;
    this.paginatedUsers = this.filteredUsers.slice(startIndex, endIndex);
  }

  onRecordsPerPageChange() {
    this.currentPage = 1;
    this.updatePagination();
  }

  goToPage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.updatePagination();
    }
  }

  getPageNumbers(): number[] {
    const pages: number[] = [];
    const maxPages = 5;
    let startPage = Math.max(1, this.currentPage - Math.floor(maxPages / 2));
    let endPage = Math.min(this.totalPages, startPage + maxPages - 1);

    if (endPage - startPage < maxPages - 1) {
      startPage = Math.max(1, endPage - maxPages + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    return pages;
  }

  // Checkbox Management for User List
  toggleUserSelection(userEmail: string) {
    if (this.selectedUsers.has(userEmail)) {
      this.selectedUsers.delete(userEmail);
    } else {
      this.selectedUsers.add(userEmail);
    }
  }

  toggleSelectAll() {
    if (this.selectedUsers.size === this.paginatedUsers.length) {
      this.selectedUsers.clear();
    } else {
      this.paginatedUsers.forEach(user => {
        this.selectedUsers.add(user.email);
      });
    }
  }

  isAllSelected(): boolean {
    return this.paginatedUsers.length > 0 && this.selectedUsers.size === this.paginatedUsers.length;
  }

  isIndeterminate(): boolean {
    return this.selectedUsers.size > 0 && this.selectedUsers.size < this.paginatedUsers.length;
  }

  // Checkbox Management for Assign Role
  toggleUserSelectionForRole(userEmail: string) {
    if (this.selectedUsersForRole.has(userEmail)) {
      this.selectedUsersForRole.delete(userEmail);
    } else {
      this.selectedUsersForRole.add(userEmail);
    }
  }

  toggleSelectAllForRole() {
    if (this.selectedUsersForRole.size === this.filteredUsersForRole.length) {
      this.selectedUsersForRole.clear();
    } else {
      this.filteredUsersForRole.forEach(user => {
        this.selectedUsersForRole.add(user.email);
      });
    }
  }

  isAllSelectedForRole(): boolean {
    return this.filteredUsersForRole.length > 0 && this.selectedUsersForRole.size === this.filteredUsersForRole.length;
  }

  // Add User
  openAddUserModal() {
    this.showAddUserModal = true;
    const defaultRole = this.currentUserRole === 'ADMIN' ? 'HR' : '';
    this.addUserForm.reset({
      accountStatus: 'ACTIVE',
      role: defaultRole
    });
  }

  closeAddUserModal() {
    this.showAddUserModal = false;
    this.addUserForm.reset();
  }

  addUser() {
    if (this.addUserForm.valid) {
      this.loading = true;

      const userData = {
        userName: this.addUserForm.value.userName,
        email: this.addUserForm.value.email,
        phone: this.addUserForm.value.phone,
        role: this.addUserForm.value.role,
        accountStatus: this.addUserForm.value.accountStatus,
        password: 'TempPassword123!' // Temporary password, should be changed
      };

      const currentUser = this.authService.getUserInfo();
      const createdBy = currentUser?.userId || 1;

      this.authService.registerUser(userData, createdBy).subscribe({
        next: () => {
          this.alertService.showSuccess('User added successfully!');
          this.loading = false;
          this.closeAddUserModal();
          this.fetchAllUsers();
        },
        error: (err) => {
          this.alertService.showError('Failed to add user: ' + (err.error?.message || err.message || 'Unknown error'));
          this.loading = false;
          console.error('Error adding user:', err);
        }
      });
    } else {
      this.alertService.showError('Please fill all required fields correctly.');
    }
  }

  // Bulk Delete
  openBulkDeleteModal() {
    if (this.selectedUsers.size === 0) {
      this.alertService.showError('Please select at least one user to delete.');
      return;
    }

    let usersToFilter = [...this.allUsers];
    // Show only HR users if current user is Admin
    if (this.currentUserRole === 'ADMIN') {
      usersToFilter = usersToFilter.filter(user => user.role === 'HR');
    }
    // Filter out ADMIN and HR users if current user is HR
    else if (this.currentUserRole === 'HR') {
      usersToFilter = usersToFilter.filter(user => user.role !== 'ADMIN' && user.role !== 'HR');
    }

    this.usersToDelete = usersToFilter.filter(user => this.selectedUsers.has(user.email));
    this.showDeleteModal = true;
  }

  closeDeleteModal() {
    this.showDeleteModal = false;
    this.usersToDelete = [];
  }

  confirmBulkDelete() {
    if (this.usersToDelete.length === 0) return;

    this.loading = true;

    const deletePromises = this.usersToDelete.map(user =>
      this.authService.deleteUser(user.email).toPromise()
    );

    Promise.all(deletePromises)
      .then(() => {
        this.alertService.showSuccess(`${this.usersToDelete.length} user(s) deleted successfully.`);
        this.loading = false;
        this.closeDeleteModal();
        this.selectedUsers.clear();
        this.fetchAllUsers();
      })
      .catch((err) => {
        this.alertService.showError('Failed to delete some users. Please try again.');
        this.loading = false;
        console.error('Error deleting users:', err);
        this.fetchAllUsers();
      });
  }

  // Edit User
  openEditUserModal(user: any) {
    this.userToEdit = user;
    this.editUserForm.patchValue({
      userName: user.userName,
      phone: user.phone,
      role: user.role,
      accountStatus: user.accountStatus
    });
    this.showEditUserModal = true;
  }

  updateUser() {
    if (this.editUserForm.valid && this.userToEdit) {
      if (this.currentUserRole === 'ADMIN') {
        this.editUserForm.patchValue({ role: this.userToEdit.role });
      } else if (this.currentUserRole === 'HR') {
        // HR can change role, but only to allowed roles
        const newRole = this.editUserForm.value.role;
        if (newRole && !this.availableRolesForAssign.includes(newRole)) {
          this.alertService.showError(`You can only assign roles: ${this.availableRolesForAssign.join(', ')}`);
          this.editUserForm.patchValue({ role: this.userToEdit.role });
          return;
        }
      }
      this.loading = true;
      const userDto = {
        userId: this.userToEdit.userId,
        userName: this.editUserForm.value.userName,
        email: this.userToEdit.email,
        phone: this.editUserForm.value.phone,
        role: this.currentUserRole === 'ADMIN' ? this.userToEdit.role : this.editUserForm.value.role,
        accountStatus: this.editUserForm.value.accountStatus
      };

      this.authService.updateUser(this.userToEdit.email, userDto).subscribe({
        next: () => {
          this.alertService.showSuccess('User updated successfully!');
          this.loading = false;
          this.closeEditUserModal();
          this.fetchAllUsers();
        },
        error: (err) => {
          this.alertService.showError('Failed to update user: ' + (err.error || err.message || 'Unknown error'));
          this.loading = false;
          console.error('Error updating user:', err);
        }
      });
    } else {
      this.alertService.showError('Please fill all required fields correctly.');
    }
  }

  closeEditUserModal() {
    this.showEditUserModal = false;
    this.userToEdit = null;
    this.editUserForm.reset();
  }

  // Delete Single User
  deleteUser(user: any) {
    this.alertService.showConfirm(
      'Delete User?',
      `Are you sure you want to Delete this ${user.userName}`,
      'Yes, delete it!'
    ).then((confirmed) => {
      if (confirmed) {
        this.loading = true;

        this.authService.deleteUser(user.email).subscribe({
          next: () => {
            this.alertService.showSuccess(`User ${user.userName} has been deleted successfully.`);
            this.loading = false;
            this.fetchAllUsers();
          },
          error: (err) => {
            this.alertService.showError('Failed to delete user: ' + (err.error || err.message || 'Unknown error'));
            this.loading = false;
            console.error('Error deleting user:', err);
          }
        });
      }
    });
  }

  // Assign Role - Single User
  assignRoleToUser(user: any, newRole: string, event?: any) {
    if (!this.canChangeRoles) {
      this.alertService.showError('You do not have permission to change user roles.');
      if (event && event.target) {
        event.target.value = user.role;
      }
      return;
    }

    if (!newRole) {
      this.alertService.showError('Please select a role.');
      if (event && event.target) {
        event.target.value = user.role;
      }
      return;
    }

    if (!this.availableRolesForAssign.includes(newRole)) {
      this.alertService.showError(`You can only assign roles: ${this.availableRolesForAssign.join(', ')}`);
      if (event && event.target) {
        event.target.value = user.role;
      }
      return;
    }
    if (newRole === user.role) {
      return;
    }
    const originalRole = user.role;

    // Show confirmation before updating
    this.alertService.showConfirm(
      'Update Role?',
      `Are you sure you want to change the role of ${user.userName} from ${originalRole} to ${newRole}?`,
      'Yes, update it!'
    ).then((confirmed) => {
      if (confirmed) {
        this.loading = true;

        const userDto = {
          userId: user.userId,
          userName: user.userName,
          email: user.email,
          phone: user.phone,
          role: newRole,
          accountStatus: user.accountStatus
        };

        this.authService.updateUser(user.email, userDto).subscribe({
          next: () => {
            this.alertService.showSuccess(`Role updated successfully for ${user.userName}.`);
            this.loading = false;
            this.fetchAllUsers();
            this.applyRoleFilters();
          },
          error: (err) => {
            this.alertService.showError('Failed to update role: ' + (err.error || err.message || 'Unknown error'));
            this.loading = false;
            console.error('Error updating role:', err);
            this.fetchAllUsers();
            this.applyRoleFilters();
          }
        });
      } else {
        if (event && event.target) {
          event.target.value = originalRole;
        } else {
          this.fetchAllUsers();
          this.applyRoleFilters();
        }
      }
    });
  }
  // Assign Role - Bulk Update
  bulkAssignRole() {
    if (!this.canChangeRoles) {
      this.alertService.showError('You do not have permission to change user roles.');
      return;
    }

    if (this.selectedUsersForRole.size === 0) {
      this.alertService.showError('Please select at least one user.');
      return;
    }

    if (!this.selectedRole) {
      this.alertService.showError('Please select a role to assign.');
      return;
    }
    // Check if selected role is in allowed roles
    if (!this.availableRolesForAssign.includes(this.selectedRole)) {
      this.alertService.showError(`You can only assign roles: ${this.availableRolesForAssign.join(', ')}`);
      return;
    }

    this.loading = true;

    let usersToFilter = [...this.allUsers];
    // Show only HR users if current user is Admin
    if (this.currentUserRole === 'ADMIN') {
      usersToFilter = usersToFilter.filter(user => user.role === 'HR');
    }
    // Filter out ADMIN and HR users if current user is HR
    else if (this.currentUserRole === 'HR') {
      usersToFilter = usersToFilter.filter(user => user.role !== 'ADMIN' && user.role !== 'HR');
    }

    const usersToUpdate = usersToFilter.filter(user => this.selectedUsersForRole.has(user.email));
    const updatePromises = usersToUpdate.map(user => {
      const userDto = {
        userId: user.userId,
        userName: user.userName,
        email: user.email,
        phone: user.phone,
        role: this.selectedRole,
        accountStatus: user.accountStatus
      };
      return this.authService.updateUser(user.email, userDto).toPromise();
    });

    Promise.all(updatePromises)
      .then(() => {
        this.alertService.showSuccess(`Role "${this.selectedRole}" assigned to ${usersToUpdate.length} user(s) successfully.`);
        this.loading = false;
        this.selectedUsersForRole.clear();
        this.selectedRole = '';
        this.assignRoleForm.reset();
        this.fetchAllUsers();
        this.applyRoleFilters();
      })
      .catch((err) => {
        this.alertService.showError('Failed to update roles for some users. Please try again.');
        this.loading = false;
        console.error('Error updating roles:', err);
        this.fetchAllUsers();
        this.applyRoleFilters();
      });
  }

  // Get Status Badge Class
  getStatusClass(status: string): string {
    return status === 'ACTIVE' ? 'status-active' : 'status-inactive';
  }

  // Get end record number for pagination
  getEndRecordNumber(): number {
    return Math.min(this.currentPage * this.recordsPerPage, this.filteredUsers.length);
  }

  // Get total users count (only HR for Admin, excluding ADMIN and HR for HR)
  getTotalUsersCount(): number {
    let usersToCount = [...this.allUsers];
    // Show only HR users if current user is Admin
    if (this.currentUserRole === 'ADMIN') {
      usersToCount = usersToCount.filter(u => u.role === 'HR');
    }
    // Filter out ADMIN and HR users if current user is HR
    else if (this.currentUserRole === 'HR') {
      usersToCount = usersToCount.filter(u => u.role !== 'ADMIN' && u.role !== 'HR');
    }
    return usersToCount.length;
  }

  // Get active users count
  getActiveUsersCount(): number {
    let usersToCount = [...this.allUsers];
    // Show only HR users if current user is Admin
    if (this.currentUserRole === 'ADMIN') {
      usersToCount = usersToCount.filter(u => u.role === 'HR');
    }
    // Filter out ADMIN and HR users if current user is HR
    else if (this.currentUserRole === 'HR') {
      usersToCount = usersToCount.filter(u => u.role !== 'ADMIN' && u.role !== 'HR');
    }
    return usersToCount.filter(u => u.accountStatus === 'ACTIVE').length;
  }
}
