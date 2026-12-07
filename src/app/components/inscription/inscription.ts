import { Component, computed, inject, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ConfService } from '../../services/conf-service';

@Component({
  selector: 'app-inscription',
  imports: [DatePipe],
  templateUrl: './inscription.html',
  styleUrl: './inscription.css',
})
export class Inscription {
  private confService = inject(ConfService);

  // Reçu depuis l'URL : inscription/:id
  id = input.required<string>();

  confdetails = computed(() =>
    this.confService.conferences.find((c) => c.id === Number(this.id()))
  );
}