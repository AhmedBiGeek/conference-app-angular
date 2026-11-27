export class Organizer {
  id: number;
  name: string;
  email: string;
  picture: string;
  university: string;

  constructor(id: number, name: string, email: string, picture: string, university: string) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.picture = picture;
    this.university = university;
  }
}
