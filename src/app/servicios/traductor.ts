import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';

@Injectable({
  providedIn: 'root',
})
export class TraductorService {

  constructor(private http: HttpClient) {

  }

  getLanguages(): Observable<any> {
    let httpOptions = {
      headers: new HttpHeaders({
        'x-rapidapi-host': 'google-translate113.p.rapidapi.com',
        'x-rapidapi-key': '47e5212369mshafb33703c89998fp19464djsnbe3d81362341',
        'Content-Type': 'application/json',
      })
    }
    return this.http.get("https://google-translate113.p.rapidapi.com/api/v1/translator/support-languages", httpOptions)
  }

  translate(fuente: string, destino: string, textoTraducido: string): Observable<any> {
    let httpOptions = {
      headers: new HttpHeaders({
        'x-rapidapi-host': 'google-translate113.p.rapidapi.com',
        'x-rapidapi-key': '47e5212369mshafb33703c89998fp19464djsnbe3d81362341',
        'Content-Type': 'application/json',
      })
    }

    let body = {
      "from": fuente,
      "to": destino,
      "text": textoTraducido,
    }
    console.log(body);

    return this.http.post("https://google-translate113.p.rapidapi.com/api/v1/translator/text", body, httpOptions)
  }

}
