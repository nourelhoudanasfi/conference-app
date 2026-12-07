import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ConfService } from '../../services/conf-service';
import { inject } from '@angular/core';
@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  confservice = inject(ConfService);
  long=this.confservice.conferences.length;
  listItems = [
    { name: 'Accueil', link: '/' },
    { name: 'Profil', link: '/profil' },
    { name: 'Conférences', link: '/conferences' },
    { name: 'Amis', link: '/friends' },
    { name: 'Notifications', link: '/notifications' },
    { name: 'Admin', link: '/admin' },
  ];
}