import { CommonModule } from '@angular/common';
import { Component ,EventEmitter,Input, output, Output} from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-child',
  imports: [FormsModule,CommonModule],
  templateUrl: './child.component.html',
  styleUrl: './child.component.css',
  standalone:true
})
export class ChildComponent {
@Input() ChildData:any;

@Output() ChildEmitter = new EventEmitter();


@Output() ParentFunction = new EventEmitter<void>();


parentdata:string = "";

public GetParentdata(data:string):void{
this.parentdata = data;
this.ChildEmitter.emit(this.parentdata);
}

public CallParentFunction(){
  this.ParentFunction.emit();
}
public ChildAlter():void{
  alert("I am Child Function Call by parent");
}
}
