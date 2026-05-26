import { Component } from '@angular/core';
import { ProductoService } from '../../servicios/producto';
import { Producto } from '../../models/producto';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-producto-form',
  imports: [FormsModule, CommonModule],
  templateUrl: './producto-form.html',
  styleUrl: './producto-form.css',
})
export class ProductoForm {


  producto: Producto;
  accion: string = "";

  constructor(private productoService: ProductoService,
              private router: Router,
              private activatedRoute: ActivatedRoute
            ){
    this.producto = new Producto("0", "","","",0, false);
  }

  ngOnInit(){
    this.activatedRoute.params.subscribe(params => {
      let id = params['id'];
      if (id == 0) {
        this.accion = "agregar";
      }
      else {
        this.accion = "modificar";
      }
    } )
  }

  agregarProducto(){
    this.productoService.addProduct(this.producto);
    this.router.navigate(['/producto']);
  }

  modificarProducto(){
    this.productoService.updateProduct(this.producto);
    this.router.navigate(['/producto']);

  }

  cargarProducto(id: string){

  }

}
