import { Routes } from '@angular/router';
import { VocationApartments } from './vocation-apartments/vocation-apartments';
import { ApartmentsForSale } from './apartments-for-sale/apartments-for-sale';
import { ApartmentsForRent } from './apartments-for-rent/apartments-for-rent';
import { Subscription } from './subscription/subscription';
import { Finish } from './finish/finish';

export const routes: Routes = [
    { path: 'rent', component: ApartmentsForRent},
    { path: 'sale', component: ApartmentsForSale },
    { path: 'vocation', component: VocationApartments },
    { path: 'subscription', component: Subscription },
    { path: 'finish', component: Finish }
];
