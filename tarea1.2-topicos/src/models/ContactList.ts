import type { Contact } from "./Contact";
import { randomUUID } from "crypto"; // Para generar IDs únicos

export class ContactList {
  private contacts: Contact[] = [];

  getContacts(): Contact[] {
    return this.contacts;
  }

  addContact(nombre: string, email: string, telefono: string): Contact {
    const newContact: Contact = {
      id: randomUUID(),
      nombre,
      email,
      telefono,
    };
    this.contacts.push(newContact);
    return newContact;
  }

  deleteContact(id: string): boolean {
    const index = this.contacts.findIndex((c) => c.id === id);
    if (index !== -1) {
      this.contacts.splice(index, 1);
      return true;
    }
    return false;
  }
}
