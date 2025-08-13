import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';

@Component({
  selector: 'app-box',
  imports: [FormsModule,CommonModule],
  templateUrl: './box.component.html',
  styleUrl: './box.component.css'
})
export class BoxComponent {

  public  maxlength:boolean = false;
  public MyName:string = "Muhammad Sajid";
  public name: String = '';
  public backgroundcolor = "nothing";
  public ShowNotification(n:string):void{
    alert(n);
  }
  public checkLength(name:string){
    this.name = name;
    if(name.length>=10){
      this.maxlength = true;
    }
  }
public UpdateName(name: string) {
  this.name = name;
  const age = parseInt(name, 10);
  if (!isNaN(age)) {
    if (age < 18) {
      this.backgroundcolor = "under";
    } else {
      this.backgroundcolor = "over";
    }
  } else {
    this.backgroundcolor = "nothing";  // fallback if not a number
  }
}


  public Reset():void{
    this.name = "";
    this.maxlength = false;
  }
}
