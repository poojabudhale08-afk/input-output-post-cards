import { Component, Input, OnInit, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-child-one',
  templateUrl: './child-one.component.html',
  styleUrls: ['./child-one.component.scss']
})
export class ChildOneComponent implements OnInit {

  @Input() getMsgFromParents !: string
  constructor() { }

  ngOnChanges(changes : SimpleChanges): void{
    console.log(changes)
  }

  ngOnInit(): void {
    console.log(this.getMsgFromParents);
  }


}
