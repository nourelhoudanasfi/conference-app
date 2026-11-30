import { Component, computed, inject, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Router } from '@angular/router';
import { ConfService } from '../../services/conf-service';

@Component({
  selector: 'app-conference-details',
  imports: [DatePipe],
  templateUrl: './conference-details.html',
  styleUrl: './conference-details.css',
})
export class ConferenceDetails {
  // Lié automatiquement au paramètre :id de la route
  id = input.required<string>();

  private confService = inject(ConfService);
  private router = inject(Router);

  conference = computed(() =>
    this.confService.conferences.find(c => c.id === Number(this.id()))
  );

  back(): void {
    this.router.navigate(['/conferences']);
  }
}
