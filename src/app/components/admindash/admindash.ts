import { Component, OnInit } from '@angular/core';
import{ CommonModule } from '@angular/common';
import { PatientService } from '../../services/patient.service';
import { RouterModule } from '@angular/router';


@Component({
  selector: 'app-admindash',
  standalone:true,
  imports: [CommonModule, RouterModule],
  templateUrl: './admindash.html',
  styleUrls: ['./admindash.css']
})
export class Admindash implements OnInit {
 
  patients: any[] = [];

  constructor(private patientservice: PatientService){}

  ngOnInit():void{
    this.getPatients();
  }
  isSidebarOpen: boolean = false;

  toggleSidebar() {
    this.isSidebarOpen=!this.isSidebarOpen;
  }
  
  getPatients(){
    this.patientservice.getPatientList().subscribe((data: any) => {
      console.log('API data:', data); // <-- Add this
      this.patients = data;
    })
  }

  deletePatient(id:number){
    this.patientservice.deletePatient(id).subscribe(data=>{
      console.log(data);
      alert("Deleted Successfully");
      this.getPatients();
    })
  }
}
