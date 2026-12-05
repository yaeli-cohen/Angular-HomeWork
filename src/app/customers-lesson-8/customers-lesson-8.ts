import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-customers-lesson-8',
  imports: [CommonModule],
  templateUrl: './customers-lesson-8.html',
  styleUrl: './customers-lesson-8.css',
})
export class CustomersLesson8 {
customersList = [
    { id: 1, name: 'John Doe', email: 'john.doe@example.com' },
    { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com' },
    { id: 3, name: 'Bob Johnson', email: 'bob.johnson@example.com' },
    { id: 4, name: 'Alice Williams', email: 'alice.williams@example.com' },
    { id: 5, name: 'Michael Brown', email: 'michael.brown@example.com' },
    { id: 6, name: 'Emily Davis', email: 'emily.davis@example.com' }
];
}
