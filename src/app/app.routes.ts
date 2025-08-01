import { Routes } from '@angular/router';
import { ProductComponent } from './compponents/product/product.component';
import { AddproductComponent } from './compponents/addproduct/addproduct.component';

export const routes: Routes = [{ path: 'products', component: ProductComponent }
    ,{ path: 'add-product', component: AddproductComponent }
];
