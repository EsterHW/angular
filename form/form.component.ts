import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import {FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-form',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule, NgIf],
  templateUrl: './form.component.html',
  styleUrl: './form.component.css'
})
export class FormComponent {


  formVisit = new FormGroup({
    fullName: new FormControl('', Validators.required),
    phone: new FormControl('', [Validators.minLength(9), Validators.maxLength(10), Validators.required]),
    date: new FormControl('',),
    accountNumber: new FormControl('2000', Validators.min(1000)),
    description: new FormControl('', [Validators.minLength(4), Validators.maxLength(50), Validators.required]),
    address: new FormControl(''),
    city: new FormControl('מודיעין עילית'),


  })



  // status:
  // valid-invalid
  // touched - untouched
  // dirty - pristin

  sendForm() {

    if (this.formVisit.invalid) alert('לא תקין');
      return;
    console.log(this.formVisit.value)
  }



  reset() {
    this.formVisit.reset();


  }

}