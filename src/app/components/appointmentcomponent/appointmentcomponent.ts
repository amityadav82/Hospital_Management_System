import { Component } from '@angular/core';
import { AppointmentService } from '../../services/appointment.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';



@Component({
  selector: 'app-appointmentcomponent',
  standalone:true,
  imports: [CommonModule,RouterModule],
  templateUrl: './appointmentcomponent.html',
  styleUrls: ['./appointmentcomponent.css']
})
export class Appointmentcomponent {
  appointments: any[] = [];

  constructor(private appointmentservice: AppointmentService){}

  ngOnInit(): void {
    this.getAllAppointments();
  }




  getAllAppointments(){
    this.appointmentservice.getAppointments().subscribe(data=>{
      this.appointments=data;
    })
}

   deleteAppointment(id:number){
        this.appointmentservice.deleteAppointment(id).subscribe(data=>{
          console.log(data);
          alert("Deleted Successfully");
          this.getAllAppointments();
        })
      }
}
