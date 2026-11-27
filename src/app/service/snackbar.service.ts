import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class SnackbarService {

  constructor(private _snackbar  :MatSnackBar) { }

  successMsg(msg: string){
    this._snackbar.open(msg, 'close',{
      duration : 3000,
      horizontalPosition : 'right',
      verticalPosition: 'top',
      panelClass : ['success-snackbar']
    })
  }
  
  
  errorMsg(msg: string){
    this._snackbar.open(msg, 'close',{
      duration : 3000,
      horizontalPosition : 'right',
      verticalPosition: 'top',
      panelClass : ['error-snackbar']
    })
  }
}
