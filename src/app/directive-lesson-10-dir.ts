import { Directive } from '@angular/core';
import { HostListener } from '@angular/core';
import { ElementRef } from '@angular/core';


@Directive({
  selector: '[appDirectiveLesson10]'
})
export class DirectiveLesson10Directive {

  constructor( private el: ElementRef ) {
    this.el.nativeElement.setAttribute('appDirectiveLesson10', '');
  }

    @HostListener('mouseover')
    onMouseOver() {
      if(!this.el.nativeElement.validity.valid) {
      this.el.nativeElement.style.border = '2px solid red';
    }}
    @HostListener('mouseout')
    onMouseOut() {
      //כאשר העכבר עובר על שדה שאינו תקין – ידגיש את המסגרת באדום
// כאשר העכבר עובר מהשדה – המסגרת תשאר אדומה בחלקה הימני
if(!this.el.nativeElement.validity.valid) {
     this.el.nativeElement.style.border = 'none';
      this.el.nativeElement.style.borderRight = '2px solid red';
    }
    if(this.el.nativeElement.validity.valid) {
      this.el.nativeElement.style.border = 'none';
    }
  }
}
