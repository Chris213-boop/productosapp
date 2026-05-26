import { Component } from '@angular/core';
import { ProductoService } from '../../servicios/producto';
import { Producto } from '../../models/producto';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';


@Component({
  selector: 'app-producto',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './productoComponent.html',
  styleUrl: './producto.css',
})

export class ProductoComponent {

  productos: Producto[] = [];

  constructor(private productoService: ProductoService,
              private router: Router) {
    this.productos = this.productoService.getProducts();
  }

  metodo(){
    this.productoService.getProducts();
  }

  irFormularioProducto(){
    this.router.navigate(['/producto-form', 0]);
  }

  eliminarProducto(id: string){
    this.productoService.deletProduct(id);
  }

  editarProducto(producto: Producto){
    this.router.navigate(['/producto-form', producto.id]);
  }
}
