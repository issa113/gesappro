import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ApprovisionnementService {
  private apiUrl = 'http://localhost:3000/approvisionnements';

  constructor(private http: HttpClient) {}

  getApprovisionnements(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  addApprovisionnement(data: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, data);
  }

  deleteApprovisionnement(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
