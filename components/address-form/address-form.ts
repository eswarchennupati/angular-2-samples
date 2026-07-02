function zipValidator(zip) {

    var valid = /^\d{5}$/.test(zip.value);

    if(valid){
        return null;
    }

    return {"invalidZip":true};
}

import {Component} from '@angular/core';
import {FormGroup, Validators, FormControl} from '@angular/forms';

declare var pendo: any;

@Component({
    selector: 'address-form',
    templateUrl: './address-form.html'
})

export class AddressForm {

    form;
    payLoad = null;

    constructor() {
        let group:any = {};
        group.firstName =  new FormControl('', Validators.required);
        group.streetAddress = new FormControl('', Validators.required);
        group.zip = new FormControl('', zipValidator);
        group.type = new FormControl('home');

        this.form = new FormGroup(group);
    }

    onSubmit() {
        this.payLoad = JSON.stringify(this.form.value);
        if (typeof pendo !== 'undefined') {
            pendo.track("address_form_submitted", {
                firstName: this.form.value.firstName,
                streetAddress: this.form.value.streetAddress,
                zip: this.form.value.zip,
                addressType: this.form.value.type,
                formValid: this.form.valid
            });
        }
    }
}