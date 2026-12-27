import { Component } from '@angular/core';
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import {NgFor} from '@angular/common';



@Component({
  selector: 'app-catering-menu-lesson11',
  imports: [MatListModule,MatButtonModule, MatMenuModule, NgFor],
  templateUrl: './catering-menu-lesson11.html',
  styleUrl: './catering-menu-lesson11.css',
})
export class CateringMenuLesson11 {
 
  listOfSalads: string[] = ['סלט ירקות', 'סלט טונה', 'סלט חומוס', 'סלט חסה '];
 listOfAppetizers : string[] = ['מרק ירקות', 'בלינצס', 'מרק עוף'];
 listOfMainCourses : string[] = ['סטייק', 'שניצל','שיפודים', 'דג', 'רולדת בשר'];
 listOfSides : string[] = ['אורז', 'תפוחי אדמה', 'ירקות קלויים','אנטיפסטי', 'פשטיות ירקות', 'פירה', 'קוגל תפו"א'];
  listOfDesserts : string[] = ['עוגת שוקולד', 'גלידה', 'פאי תפוחים', 'קומפוט פירות', 'סופלה'];

}
