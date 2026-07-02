import {Component} from '@angular/core';
import {Contact} from './contact';

declare var pendo: any;

@Component({
    selector: 'contact-list',
    templateUrl: './contact-list.html'
})

export class ContactList {
    contacts: Array<Contact> = [];

    addContact(name,phone){
        const contact = new Contact(name.value,phone.value);
        this.contacts.push(contact);
        if (typeof pendo !== 'undefined') {
            pendo.track("contact_added", {
                hasName: !!name.value,
                hasPhone: !!phone.value,
                totalContactsAfterAdd: this.contacts.length
            });
        }
        name.value = '';
        phone.value = '';
    }

    removeContact(contact){
        const index = this.contacts.indexOf(contact);
        this.contacts.splice(index,1);
        if (typeof pendo !== 'undefined') {
            pendo.track("contact_removed", {
                totalContactsAfterRemove: this.contacts.length
            });
        }
    }
}
