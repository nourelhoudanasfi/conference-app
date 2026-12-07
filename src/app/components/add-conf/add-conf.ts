import { Component } from '@angular/core';
import { FormControl, FormGroup,ReactiveFormsModule, Validators } from '@angular/forms';
@Component({
  selector: 'app-add-conf',
  imports: [ReactiveFormsModule],
  templateUrl: './add-conf.html',
  styleUrl: './add-conf.css',
})
export class AddConf {
  addConfForm=new FormGroup({
    title: new FormControl('', [Validators.required, Validators.minLength(3)]),
    description: new FormControl('', Validators.required),
    date: new FormControl('', Validators.required),
    maxParticipants: new FormControl('', [Validators.required, Validators.min(1)]),
    lieu: new FormControl('', [Validators.required, Validators.minLength(3)]),
  })
  show(f:FormGroup){
    console.log(f.value);
  }

}
