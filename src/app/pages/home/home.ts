import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { organizers } from '../../data/organizers';
import { Conference } from '../../models/conference';
import { OrganizerList } from '../../components/organizer-list/organizer-list';

@Component({
  selector: 'app-home',
  imports: [CommonModule, FormsModule, OrganizerList],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  title = 'Home 4DAS 9';
  searchTitle: string | null = null;
  listConferences: Conference[] = [];

  ngOnInit() {
    const [amira, yassine, ines, omar] = organizers;
    this.listConferences = [
      new Conference(
        1,
        'Angular Conference',
        'Angular Conference Developer',
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSv8Q9Y17iP9yV07pJQIuBtfKqoy5nKcP_GiIamFG9udg&s=10',
        'ESPRIT-Tunisia',
        50,
        48,
        '10-12-2026',
        [amira, yassine],
      ),
      new Conference(
        2,
        'Angular React',
        'Angular Conference Developer',
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5agxXUSsI3J6nJYssKdxaZEO5xpTCsh4P6U4qKGXH2w&s=10',
        'ESPRIT-Tunisia',
        50,
        50,
        '10-11-2026',
        [],
      ),
      new Conference(
        3,
        'Web Architecture Summit',
        'Architecture and frontend conference',
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSv8Q9Y17iP9yV07pJQIuBtfKqoy5nKcP_GiIamFG9udg&s=10',
        'ESPRIT-Tunisia',
        40,
        12,
        '20-01-2027',
        [amira, ines, omar],
      ),
    ];
  }

  participate(conference: Conference): void {
    conference.nbr_Participation++;
  }
}
