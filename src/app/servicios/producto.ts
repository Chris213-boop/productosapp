import { Injectable } from '@angular/core';
import {Producto} from '../models/producto';

@Injectable({
  providedIn: 'root',
})
export class ProductoService {

  productos: Array<Producto>;

  constructor() {
    this.productos = Array<Producto>();
    this.productos.push(new Producto("100", 'https://example.com/producto1.jpg','Producto 1', 'Descripción del producto 1', 10.99, true));
    this.productos.push(new Producto("101", 'https://example.com/producto2.jpg', 'Producto 2', 'Descripción del producto 2', 19.99, true));
    this.productos.push(new Producto("102", 'https://example.com/producto3.jpg', 'Producto 3', 'Descripción del producto 3', 5.99, false));
  }

  addProduct(producto: Producto){
    this.productos.push(producto);
  }
  deletProduct(id: string){
    let posicion: number = -1;
    posicion = this.productos.findIndex(p => p.id == id);
    this.productos.splice(posicion, 1);
  }

  updateProduct(producto: Producto){
    let posicion: number = -1;
    posicion = this.productos.findIndex(p => p.id == producto.id);
    this.productos[posicion] = producto;
  }
  getProducts(){
    return this.productos;
  }

  getProduct(id: string){
    let posicion: number = -1;
    

  }
}
