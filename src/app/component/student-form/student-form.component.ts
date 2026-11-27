import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Istudents } from 'src/app/model/interfaces';
import { SnackbarService } from 'src/app/service/snackbar.service';
import { UuidService } from 'src/app/service/uuid.service';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss']
})
export class StudentFormComponent implements OnInit, OnChanges {

  isInEditMode: boolean = false

  @ViewChild('stdForm') stdFormRef !: NgForm
  @Input() getEditObj!: Istudents
  @Output() emitNewStd: EventEmitter<Istudents> = new EventEmitter<Istudents>()
  @Output() emitUpdatedStd: EventEmitter<Istudents> = new EventEmitter<Istudents>()

  constructor(private _uuid: UuidService,
    private _snackbar: SnackbarService
  ) { }

  ngOnChanges(changes: SimpleChanges): void {
    let getEditObj = changes['getEditObj'].currentValue
    console.log(getEditObj)
    if (getEditObj) {
      this.stdFormRef.form.patchValue(getEditObj)
      this.isInEditMode = true
    }
  }



  ngOnInit(): void {
  }

  onAdd() {
    if (this.stdFormRef.invalid) {
      this.stdFormRef.form.markAllAsTouched()
      this._snackbar.errorMsg('Unable to add the student data')
    } else {
      let newStd = { ...this.stdFormRef.form.value, stdId: this._uuid.getUuid() }
      this.emitNewStd.emit(newStd)
      console.log(newStd)
      this.stdFormRef.reset()
    }
  }

  onUpdate() {
    let updateId = this.getEditObj.stdId
    let updatedObj = { ...this.stdFormRef.form.value, stdId: updateId }
    this.emitUpdatedStd.emit(updatedObj)
    this.isInEditMode = false
    this.stdFormRef.reset()
  }

}
