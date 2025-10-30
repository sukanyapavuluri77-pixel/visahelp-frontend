import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ChatService {
  constructor(private http: HttpClient) {}

  askAgent(payload: any){
    return this.http.post('http://localhost:8000/api/visa-agent', payload)
  }
}
