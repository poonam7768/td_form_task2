import { Component, ViewChild } from '@angular/core';
import { NgForm} from '@angular/forms'

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'td_form_task2';

  @ViewChild('signupForm') SignUpFormRef ! : NgForm

    genderArr=[
      {selectgender:'Male'},
      {selectgender:'Female'},
      {selectgender:'Other'}
    ]

    selectMode ="Female"

  onSignUp(){
    console.log(this.SignUpFormRef)
  }
}
