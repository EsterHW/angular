import { Component } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ServiceService } from '../service.service';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-arnona',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule, NgIf],
  templateUrl: './arnona.component.html',
  styleUrl: './arnona.component.css'
})
export class ArnonaComponent {

  lastD: any;
  launge: any;
  d: any;

  checkValid(){
     this.service.checkValidation();

    
  }
  constructor(private service: ServiceService) {
    this.lastD = service.lastDate;
    this.launge = service.launge;
    this.d = this.getDir();
  }


  getDir() {

    if (this.launge == "Hebrew")
      this.d = "rtl";

    else
      this.d = "ltr"

    return this.d;


  }

  

  formVisit = new FormGroup({
    fullName: new FormControl('', Validators.required),
    phone: new FormControl('', [Validators.minLength(9), Validators.maxLength(10), Validators.required]),
    countChildren: new FormControl('3', Validators.min(3)),
    numToOne: new FormControl('500', Validators.min(500)),
    description: new FormControl('', [Validators.minLength(4), Validators.maxLength(50), Validators.required]),
    address: new FormControl(''),




  })


  sendForm() {

    if (this.formVisit.invalid) alert('לא תקין');

    //console.log(this.formVisit.value)
    this.formVisit.reset();
  }



  reset() {
    this.formVisit.reset();


  }



}


