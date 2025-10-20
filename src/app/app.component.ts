import { Component, computed, signal } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ContactsService, Contact } from './services/contacts.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NgFor, NgIf, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Contacts';
  loading = signal(true);
  error = signal<string | null>(null);
  contacts = signal<Contact[]>([]);
  q = signal('');
  selected = signal<Contact | null>(null);

  filtered = computed(() => {
    const query = this.q().toLowerCase().trim();
    if (!query) return this.contacts();
    return this.contacts().filter(c =>
      [c.name, c.username, c.email, c.company?.name, c.address?.city]
        .join(' ')
        .toLowerCase()
        .includes(query)
    );
  });

  constructor(private api: ContactsService) {
    this.api.getContacts().subscribe({
      next: (list: Contact[]) => {
        this.contacts.set(list);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Failed to load contacts');
        this.loading.set(false);
      }
    });
  }

  open(c: Contact) { this.selected.set(c); }
  close() { this.selected.set(null); }
}
