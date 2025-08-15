import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MaterialModule } from '../material/material-module';

@Component({
  selector: 'confirm-dialog',
  imports: [MaterialModule],
  templateUrl: './confirm-dialog.html',
  styleUrl: './confirm-dialog.scss'
})
export class ConfirmDialog {
  constructor(
    @Inject(MAT_DIALOG_DATA)
    public confirmDialogData: {title: string; message: string}
  ){}
}
