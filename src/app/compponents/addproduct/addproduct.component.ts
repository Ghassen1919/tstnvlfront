import { Component } from '@angular/core';
import { Category } from '../../models/category.model';
import { ProductService } from '../../services/product.service';
import { CategoryService } from '../../services/category.service';
import { Product } from '../../models/product.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-addproduct',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './addproduct.component.html',
 styleUrls: ['./addproduct.component.css']
})
export class AddproductComponent {
  categoryList: Category[] = [];
   categoryId: number | null = null;
   product: Product = new Product;
  constructor(
    
    public productService: ProductService, public categoryService: CategoryService,private router: Router
  ){}
  ngOnInit()
  {
    this.getCategories();
  }
getCategories(): void {
  this.categoryService.getCategories().subscribe((products) => {
    this.categoryList = products;
    ;
  });
}
 onSubmit() {
    if (!this.categoryId) {
      alert('Veuillez sélectionner une catégorie');
      return;
    }

    this.productService.addProduct(this.product, this.categoryId).subscribe(() => {
      alert('Produit ajouté avec succès');
      this.router.navigate(['/products']);
      // Optional: redirect or reset form
    });
  }
}
