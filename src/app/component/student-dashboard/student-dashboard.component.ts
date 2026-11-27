import { Component, OnInit } from '@angular/core';
import { studentsArr } from 'src/app/const/students-arr';
import { Istudents } from 'src/app/model/interfaces';
import { SnackbarService } from 'src/app/service/snackbar.service';

@Component({
  selector: 'app-student-dashboard',
  templateUrl: './student-dashboard.component.html',
  styleUrls: ['./student-dashboard.component.scss']
})
export class StudentDashboardComponent implements OnInit {

  stdArr : Istudents[] = studentsArr

  constructor(private _snackbar : SnackbarService) { }

  ngOnInit(): void {
  }

  onAddStd(std :Istudents){
    this.stdArr.unshift(std)
    this._snackbar.successMsg(`New student with name ${std.fname} created successfully`)
  }

  sendEditObj !: Istudents
  setEditObj(std : Istudents){
    this.sendEditObj = std
  }

  onUpdateStd(updObj : Istudents){
    let updIdx = studentsArr.findIndex(e => e.stdId === updObj.stdId)
    studentsArr[updIdx] = updObj
    this._snackbar.successMsg(`Student with name ${updObj.fname} updated successfully`)
    
  }

  onRemoveStd(stdId : string){
    let idx = studentsArr.findIndex(e => e.stdId === stdId)
    studentsArr.splice(idx, 1)
    this._snackbar.successMsg(`Student with id ${stdId} removed successfully`)
  }

}
