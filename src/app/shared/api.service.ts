import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environments  } from '../../environments/environments';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  constructor(
    private http: HttpClient
  ) {}

  getChefs$() {
    return this.http.get(environments.chefUrl);
  }

  addReserve$(payload: any) {
    return this.http.post(environments.apiUrl + 'berlesek', payload);
  }

}
