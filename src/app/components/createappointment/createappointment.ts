import { Component } from '@angular/core';
import { Appointmentclass } from '../../models/appointmentclass';
import { AppointmentService } from '../../services/appointment.service';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-createappointment',
  standalone:true,
  imports: [FormsModule,RouterModule],
  templateUrl: './createappointment.html',
  styleUrls: ['./createappointment.css']
})
export class Createappointment {

  appointment:Appointmentclass=new Appointmentclass();

  constructor(private appointmentservice:AppointmentService,private router:Router){}

saveAppointment(){
    this.appointmentservice.createAppointment(this.appointment).subscribe(data=>{
      console.log(data);
      alert("Appointment created successfully");
      this.goToAppointment();
    })
}

goToAppointment(){
  this.router.navigate(['/appointmentlist']);
}

  onSubmit() {
    this.saveAppointment();
  }




}
