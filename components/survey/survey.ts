import {Component,Input, OnInit} from '@angular/core';
import {FormGroup} from '@angular/forms';

declare var pendo: any;

import {QuestionModel} from './question-model';
import {TextboxQuestion} from './textbox-question';

@Component({
    selector:'survey',
    templateUrl:'./survey.html'
})

export class Survey implements OnInit{

    @Input() model : any;
    form : FormGroup;
    payLoad = null;

    ngOnInit(){
        this.form = this.model.toGroup();
    }

    onSubmit() {
        this.payLoad = JSON.stringify(this.form.value);
        if (typeof pendo !== 'undefined') {
            pendo.track("survey_submitted", {
                questionCount: Object.keys(this.form.controls).length,
                country: this.form.value.country || "",
                formValid: this.form.valid
            });
        }
    }
}