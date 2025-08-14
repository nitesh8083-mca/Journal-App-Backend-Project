import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { LoginRequest } from '../model/login-request';
import { Observable } from 'rxjs';
import { LoginResponse } from '../model/login-response';
import { JournalEntry } from '../model/journal-entry';
import { UserEntry } from '../model/user-entry';

const API_URL = "http://localhost:8080/";

@Injectable({
  providedIn: 'root'
})
export class IntegrationService {

  constructor(private http:HttpClient) { }

  doLogin(request: LoginRequest):Observable<LoginResponse>{
    return this.http.post<LoginResponse>(API_URL+'public/login', request)
  }

   // Get all journal entries
    getAllEntries(): Observable<JournalEntry[]> {
      return this.http.get<JournalEntry[]>(API_URL+'journal')
    }
  
    // Get a single journal entry by ID
    getEntryById(id: string): Observable<JournalEntry> {
      return this.http.get<JournalEntry>(`${API_URL}journal/id/${id}`);
    }
  
    // Create a new journal entry
    createEntry(entry: JournalEntry): Observable<JournalEntry> {
      return this.http.post<JournalEntry>(API_URL+'journal', entry);
    }
  
    // Update an existing journal entry
    updateEntry(entry: JournalEntry): Observable<JournalEntry> {
      return this.http.put<JournalEntry>(`${API_URL}journal/id/${entry.id}`, entry);
    }
  
    // Delete a journal entry
    deleteEntry(id: string): Observable<void> {
      return this.http.delete<void>(`${API_URL}journal/id/${id}`);
    }

    // Public signup
    createUser(user: UserEntry): Observable<UserEntry> {
      return this.http.post<UserEntry>(API_URL+'public/signup', user);
    }

    // Current logged-in user profile
    getCurrentUser(): Observable<UserEntry> {
      return this.http.get<UserEntry>(API_URL+'users/me');
    }

    // Admin APIs
    getAllUsers(): Observable<UserEntry[]> {
      return this.http.get<UserEntry[]>(API_URL+'admin/all-users');
    }

    createNormalUser(user: UserEntry): Observable<UserEntry> {
      return this.http.post<UserEntry>(API_URL+'admin/create-user', user);
    }

    createAdminUser(user: UserEntry): Observable<UserEntry> {
      return this.http.post<UserEntry>(API_URL+'admin/create-admin-user', user);
    }

    getUserById(id: string): Observable<UserEntry> {
      return this.http.get<UserEntry>(API_URL+`admin/user/${id}`);
    }

    getUserByName(name: string): Observable<UserEntry> {
      return this.http.get<UserEntry>(API_URL+`admin/user/by-name/${name}`);
    }

    searchUsersByUsername(q: string): Observable<UserEntry[]> {
      return this.http.get<UserEntry[]>(API_URL+`admin/search/by-username?q=${encodeURIComponent(q)}`);
    }

    searchUsersByEmail(q: string): Observable<UserEntry[]> {
      return this.http.get<UserEntry[]>(API_URL+`admin/search/by-email?q=${encodeURIComponent(q)}`);
    }

    updateUser(id: string, user: Partial<UserEntry>): Observable<UserEntry> {
      return this.http.put<UserEntry>(API_URL+`admin/user/${id}`, user);
    }

    updateUserRoles(id: string, roles: string[]): Observable<UserEntry> {
      return this.http.put<UserEntry>(API_URL+`admin/user/${id}/roles`, roles);
    }

    deleteUser(id: string): Observable<void> {
      return this.http.delete<void>(API_URL+`admin/user/${id}`);
    }

    // Forgot password
    requestPasswordReset(emailOrUsername: string): Observable<void> {
      return this.http.post<void>(API_URL+`public/password/forgot`, { emailOrUsername });
    }

    resetPassword(token: string, newPassword: string): Observable<void> {
      return this.http.post<void>(API_URL+`public/password/reset`, { token, newPassword });
    }

}
