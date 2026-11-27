import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { Istudents } from 'src/app/model/interfaces';
import { SnackbarService } from 'src/app/service/snackbar.service';

@Component({
  selector: 'app-student-table',
  templateUrl: './student-table.component.html',
  styleUrls: ['./student-table.component.scss']
})
export class StudentTableComponent implements OnInit {

  @Input() studentsArr !: Istudents[]
  @Output() emitEdit : EventEmitter<Istudents> = new EventEmitter<Istudents>() 
  @Output() emitRemove : EventEmitter<string> = new EventEmitter<string>() 


  constructor(private _snackbar : SnackbarService) { }

  ngOnInit(): void {
  }

  onEdit(std:Istudents){
    this.emitEdit.emit(std)
  }

  onRemove(std : string){
    let getConfirm = confirm('Are you sure you want to remove the student')
    if(getConfirm){
      this.emitRemove.emit(std)
    }else{
      this._snackbar.errorMsg('Unable to remove the student data')
    }
  }

}
