import { Component } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';
import { CommonModule } from '@angular/common';
import { CategoryService } from '../../services/category.service';
import { Category } from '../../models/category.model';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule,RouterModule],
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.css']
})
export class ProductComponent {
   productList: Product[] = [];
   category: Category = new Category;
  constructor(
    
    public productService: ProductService, public categoryService: CategoryService
  ){}
  ngOnInit()
  {
    this.getProducts();
  }
getProducts(): void {
  this.productService.getProducts().subscribe((products) => {
    this.productList = products;

    // Fetch category name for each product
    this.productList.forEach(product => {
      this.categoryService.getCategoryById(product.categoryId).subscribe(category => {
        product.categoryName = category.name;
      });
    });
  });
}
}
