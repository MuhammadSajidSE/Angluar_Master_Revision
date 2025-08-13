import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-ngdirective',
  imports: [CommonModule,FormsModule],
  templateUrl: './ngdirective.component.html',
  styleUrl: './ngdirective.component.css'
})
export class NgdirectiveComponent {
public inputdata:string = " ";
public disable = "false";
public custombackground = "bg-info";
public submitcolor = "btn-success";

public nameslist: string[] = [];
public onInputvalue(data:string):void{
if (data.length>=20) {
  this.disable = "true";
  this.custombackground = "bg-success";
  this.submitcolor = "btn-info";
}
}

public resetdata():void{
  this.disable = "false";
  this.inputdata = "";
  this.custombackground = "bg-info";
  this.submitcolor = "btn-success";
}

public addname(name:string):void{
  this.nameslist.push(name);
  this.inputdata = "";
}


public addnames(name:string):void{
  this.nameslist.push(name);
  this.inputdata = "";
}


public deletename(name: string): void {
  const index = this.nameslist.indexOf(name);
  if (index > -1) {
    this.nameslist.splice(index, 1);
  }
}



}
