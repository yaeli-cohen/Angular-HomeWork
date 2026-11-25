import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-lesson-6',
  imports: [ReactiveFormsModule, NgFor],
  templateUrl: './lesson-6.html',
  styleUrl: './lesson-6.css',
})
export class Lesson6 {
  
//    הגדירי את שדות הטופס: תאריך, שם המזמין, כתובת, עיר, טלפון,
// סיבת הזימון (התקנת מוצר חדש / תקלה בתקופת אחריות החברה /
// תקלה לאחר תקופת אחריות), מספר חשבונית, תאור התקלה
//   הוסיפי ולידציות (שדות חובה, אורך מספר הטלפון)

readonly reasons: string[] = [
    'התקנת מוצר חדש',
    'תקלה בתקופת אחריות החברה',
    'תקלה לאחר תקופת אחריות'
  ];

technicianVisitForm: FormGroup = new FormGroup({
    date: new FormControl('', [Validators.required]),
    customerName: new FormControl('', [Validators.required]),
    address: new FormControl('', [Validators.required]),
    city: new FormControl('', [Validators.required]),
    phone: new FormControl('', [
      Validators.required,
      Validators.pattern(/^0?\d{8,9}$/)
    ]),
    reason: new FormControl('', [Validators.required]),
    invoiceNumber: new FormControl(''),
    description: new FormControl('', [Validators.required])
   
    
}
)
constructor() {
  const reasonControl = this.technicianVisitForm.get('reason')!;
  const invoiceControl = this.technicianVisitForm.get('invoiceNumber')!;
  const descriptionControl = this.technicianVisitForm.get('description')!;

  const updateValidators = () => {
    const isNewInstallation = reasonControl.value === this.reasons[0];

    if (isNewInstallation) {
      invoiceControl.setValidators([Validators.required]);
      descriptionControl.clearValidators();
    } else {
      invoiceControl.clearValidators();
      descriptionControl.setValidators([Validators.required]);
    }

    invoiceControl.updateValueAndValidity();
    descriptionControl.updateValueAndValidity();
  };

  updateValidators();
  reasonControl.valueChanges.subscribe(updateValidators);
}
onSubmit() {
    this.technicianVisitForm.markAllAsTouched();

    if (this.technicianVisitForm.valid) {
      console.log('Form submitted:', this.technicianVisitForm.value);
      alert('הטופס נשלח בהצלחה!');
    } else {
      console.log('Form is invalid');
      alert('אנא מלא את כל השדות הנדרשים.');
    }}
}