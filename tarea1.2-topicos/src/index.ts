import { ContactList } from "./models/ContactList";
import { ContactView } from "./views/ContactView";
import { ContactController } from "./controllers/ContactController";

const model = new ContactList();
const view = new ContactView();
const controller = new ContactController(model, view);

controller.showContacts();

controller.add("Jorge Cruz", "jorgec@hotmail.com", "92145432");
controller.add("Mario Martinez", "mariom@gmail.com", "31234567");

controller.showContacts();

const contacts = model.getContacts();
if (contacts.length > 0) {
  const firstContact = contacts[0];
  if (firstContact) {
    const firstContactId = firstContact.id;
    controller.remove(firstContactId);
  }
}

controller.remove("1929921999");

controller.showContacts();
