import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IntegrationService } from '../../services/integration.service';
import { UserEntry } from '../../model/user-entry';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css'
})
export class AdminComponent {

  users: UserEntry[] = [];
  q = '';
  newUser: UserEntry = { userName: '', email: '', password: '', roles: ['USER'] };
  editUser: UserEntry | null = null;
  newRole = '';

  constructor(private api: IntegrationService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.api.getAllUsers().subscribe(users => this.users = users);
  }

  search(): void {
    if (!this.q) { this.loadUsers(); return; }
    this.api.searchUsersByUsername(this.q).subscribe(users => this.users = users);
  }

  clearSearch(): void {
    this.q = '';
    this.loadUsers();
  }

  startEdit(user: UserEntry): void {
    this.editUser = { ...user };
  }

  cancelEdit(): void {
    this.editUser = null;
  }

  saveEdit(): void {
    if (!this.editUser || !this.editUser.id) { return; }
    const { id, ...payload } = this.editUser as any;
    this.api.updateUser(id, payload).subscribe(() => {
      this.editUser = null;
      this.loadUsers();
    });
  }

  addRole(): void {
    if (!this.editUser || !this.newRole) return;
    const roles = new Set(this.editUser.roles || []);
    roles.add(this.newRole.toUpperCase());
    this.api.updateUserRoles(this.editUser.id!, Array.from(roles)).subscribe(u => {
      this.editUser = u;
      this.newRole = '';
      this.loadUsers();
    });
  }

  removeRole(role: string): void {
    if (!this.editUser) return;
    const roles = (this.editUser.roles || []).filter(r => r !== role);
    this.api.updateUserRoles(this.editUser.id!, roles).subscribe(u => {
      this.editUser = u;
      this.loadUsers();
    });
  }

  createUser(): void {
    this.api.createNormalUser(this.newUser).subscribe(_ => {
      this.newUser = { userName: '', email: '', password: '', roles: ['USER'] };
      this.loadUsers();
    });
  }

  deleteUser(id?: string): void {
    if (!id) return;
    if (!confirm('Delete this user?')) return;
    this.api.deleteUser(id).subscribe(() => this.loadUsers());
  }
}