import {Component,Input} from '@angular/core';
import {PubSubService} from './pub-sub-service';
import {Customer} from './customer';

declare var pendo: any;

@Component({
    selector: 'producer',
    templateUrl: './producer.html'
})

export class Producer {

    @Input() firstName = '';
    @Input() lastName = '';

    constructor(private pubSubService:PubSubService){
    }

    createCustomer(){
        let customer = new Customer();
        customer.firstName = this.firstName;
        customer.lastName = this.lastName;

        this.pubSubService.Stream.emit(customer);
        if (typeof pendo !== 'undefined') {
            pendo.track("customer_created", {
                firstName: this.firstName,
                lastName: this.lastName
            });
        }
    }
}