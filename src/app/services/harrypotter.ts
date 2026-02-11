import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Harrypotter {

  private url = 'https://hp-api.onrender.com/api/characters';

  constructor(private http: HttpClient) {}

  getCharacterByName(name: string): Observable<any[]> {
    return this.http.get<any[]>(this.url).pipe(
      map(characters =>
        characters.filter(c =>
          c.name.toLowerCase().includes(name.toLowerCase())
        )
      )
    );
  }
}
