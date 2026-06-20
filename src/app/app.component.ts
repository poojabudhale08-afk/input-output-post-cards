import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'input & output';
  msgForChild : string = 'Work Hard, Party Hard!!'

  postObj = {
    title : 'Angular 14 & 18',
    content : 'Angular 14 & 18 are the most powerful and used globally.',
    userId : 5,
    id: 121
  }

   onMsgChange(){
    this.msgForChild = "I'm very proud of You!!"
  }
}
