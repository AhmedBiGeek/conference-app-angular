import { Organizer } from './organizer';

//Conference is DTO class declared on the backendSide
//Best practice we need to declare it as interface
export class Conference {
  id: number;
  title: string;
  description: string;
  picture: string;
  address: string;
  nbr_Max: number;
  nbr_Participation: number;
  date: string;
  organizers: Organizer[];

  constructor(
    id: number,
    title: string,
    description: string,
    picture: string,
    address: string,
    nbr_Max: number,
    nbr_Participation: number,
    date: string,
    organizers: Organizer[],
  ) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.picture = picture;
    this.address = address;
    this.nbr_Max = nbr_Max;
    this.nbr_Participation = nbr_Participation;
    this.date = date;
    this.organizers = organizers;
  }
}
