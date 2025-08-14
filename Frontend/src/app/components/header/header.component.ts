import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
	selector: 'app-header',
	standalone: true,
	imports: [RouterModule, CommonModule],
	templateUrl: './header.component.html',
	styleUrl: './header.component.css'
})
export class HeaderComponent {

	isLoggedIn(): boolean {
		return !!localStorage.getItem('jwt');
	}

	isAdmin(): boolean {
		try {
			const roles = JSON.parse(localStorage.getItem('roles') || '[]');
			return Array.isArray(roles) && roles.includes('ADMIN');
		} catch {
			return false;
		}
	}

	logout(): void {
		localStorage.removeItem('jwt');
		localStorage.removeItem('roles');
		localStorage.removeItem('currentUser');
		window.location.href = '/login';
	}
}
