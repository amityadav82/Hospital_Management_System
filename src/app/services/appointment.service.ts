import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Appointmentclass } from '../models/appointmentclass';


@Injectable({
  providedIn: 'root'
})
export class AppointmentService {
  
   constructor(private HttpClient:HttpClient) { }

  private baseurl="http://localhost:8080/api/appointments"

  getAppointments():Observable<Appointmentclass[]> {
    return this.HttpClient.get<Appointmentclass[]>(`${this.baseurl}/getdata`);
  }

  createAppointment(appointment:Appointmentclass):Observable<Appointmentclass>{
    return this.HttpClient.post<Appointmentclass>(`${this.baseurl}/insert`, appointment);
  }

  deleteAppointment(id:number):Observable<Object>{
    return this.HttpClient.delete(`${this.baseurl}/delete/${id}`);
  }
}
