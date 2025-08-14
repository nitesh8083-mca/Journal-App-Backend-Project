import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { IntegrationService } from '../../services/integration.service';
import { JournalEntry } from '../../model/journal-entry';

@Component({
  selector: 'app-journals',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './journals.component.html',
  styleUrl: './journals.component.css'
})
export class JournalsComponent {

  journals: JournalEntry[] = [];
  
  constructor(private journalService: IntegrationService) {}
  
  ngOnInit(): void {
    this.loadJournals();
  }

  // Fetch journals from the backend
  loadJournals(): void {
    this.journalService.getAllEntries().subscribe({
      next: (data) => {
        console.log('Journals Data from API:', data); // Debugging
        this.journals = data;
      },
      error: (err) => console.error('Failed to load journals:', err),
    });
  }

  // Delete a journal (optional)
  deleteJournal(id: string): void {
    if (confirm('Are you sure you want to delete this journal?')) {
      this.journalService.deleteEntry(id).subscribe(() => this.loadJournals());
    }
  }

}
