import { Component,Inject, ViewChild, viewChild } from '@angular/core';
import { ChildComponent } from '../child/child.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-parent',
  imports: [
    CommonModule,  // for *ngIf, *ngFor, etc.
    FormsModule,   // for ngModel
    ChildComponent // your child component
  ],
  templateUrl: './parent.component.html',
  styleUrls: ['./parent.component.css']
})
export class ParentComponent {

  @ViewChild(ChildComponent) ChildFunction!:ChildComponent;
  childdata: string = "";
  parentdata: string = "";
  public GetChildata(data: string): void {
    this.childdata = data;
  }

  public CallChildFunction(){
    this.ChildFunction.ChildAlter();
  }
  public ParentAlter():void{
    alert("I am Parent Function Call by Child")
  }
}
