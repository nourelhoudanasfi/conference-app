import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe, NgClass, UpperCasePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Conference } from '../../models/conference';
import { ConfService } from '../../services/conf-service';

@Component({
  selector: 'app-conference-list',
  imports: [FormsModule, NgClass, UpperCasePipe, DatePipe, RouterLink],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css',
})
export class ConferenceList {
  conferenceService = inject(ConfService);
  conferences = this.conferenceService.conferences;
  today: Date = new Date();
  searchTerm = '';

  get upcoming(): Conference[] {
    return this.conferences.filter((c) => c.date > this.today);
  }

  get filteredConferences(): Conference[] {
    const term = this.searchTerm.trim().toLowerCase();
    return this.upcoming.filter((c) => c.title.toLowerCase().includes(term));
  }

  remaining(c: Conference): number {
    return c.maxParticipants - c.nbParticipants;
  }

  register(c: Conference): void {
    if (this.remaining(c) > 0) {
      c.nbParticipants++;
    }
  }
}
