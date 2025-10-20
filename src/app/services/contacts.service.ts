import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

export interface Contact {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  company: { name: string; catchPhrase: string };
  address: { city: string; street: string; suite: string; zipcode: string };
}

@Injectable({ providedIn: 'root' })
export class ContactsService {
  private url = 'https://jsonplaceholder.typicode.com/users';
  constructor(private http: HttpClient) {}

  getContacts(): Observable<Contact[]> {
    return this.http.get<Contact[]>(this.url)
      .pipe(map((list: Contact[]) => list.sort((a, b) => a.name.localeCompare(b.name))));
  }
}
