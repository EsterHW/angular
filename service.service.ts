import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})


export class ServiceService {

  constructor() { }

  launge =  "Hebrew";
  lastDate = 20261231 ;

  ans = 20261203;
  

  checkValidation(){
       if(this.lastDate <= this.ans )
          alert("עברו "+ this.ans + "יום מתאריך סיום הגשת הבקשות")
        
        
 }

}
