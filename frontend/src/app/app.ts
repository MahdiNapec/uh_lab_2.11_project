import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HttpClient } from '@angular/common/http';



@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('frontend');

  constructor(private http: HttpClient) {}

  message: string = "";

  getmessage() {
    try {
      this.http.get<any>("http://localhost:8080/api/").subscribe({
        next: (res) => {
          this.message = res.message;
        }, 
        error: (err) => {
          this.message = err.error.message;
        }
        
      });
    } catch {
      console.log("can't send request")
    }
    
  }

}
