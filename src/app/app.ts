import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {
  title = 'My Student Tracker App';

  studentInfo = {
    name: 'Hashim Mohammed',  // Change this to your name
    age: 21,                 // Change this to your age
    course: 'Mobile App Development'
  };

  skills = [
    'HTML',
    'CSS',
    'Learning JavaScript',
    'Learning Angular'
  ];

  addSkill() {
    console.log('Skills array:', this.skills);
    const newSkill = prompt('Enter a new skill you want to learn:');
    if (newSkill) {
      this.skills.push(newSkill);
      console.log('Updated skills:', this.skills);
    }
  }
}
