import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Patientclass } from '../models/patientclass';

@Injectable({
  providedIn: 'root'
})
export class PatientService {
  
   constructor(private httpclient:HttpClient){}

  private baseurl="http://localhost:8080/api/patients";

  getPatientList():Observable<Patientclass[]>{
    return this.httpclient.get<Patientclass[]>(`${this.baseurl}/getdata`);
  }

   deletePatient(id:number):Observable<Object>{
    return this.httpclient.delete(`${this.baseurl}/delete/${id}`);
  }
}
