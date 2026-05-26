import { Component } from '@angular/core';
import { TraductorService } from '../../servicios/traductor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-traductor',
  imports: [FormsModule, CommonModule],
  templateUrl: './traductor.html',
  styleUrl: './traductor.css',
})
export class Traductor {

  fuente: string = "";
  destino: string= "";
  textoTraducido: string = "";
  result: string = "";

  lenguajes: Array<any> = [];

  constructor(private traductorService: TraductorService){
  }



  obtenerLenguajes(){
    console.log("API llamada");
    this.traductorService.getLanguages().subscribe(
      (result:any)=>{
        //console.log(result);
        this.lenguajes = result;
      },
      (error:any)=>{
        console.log(error);
      }
    )
  }


  traducir(){
    this.traductorService.translate(this.fuente, this.destino, this.textoTraducido).subscribe(
      (result:any)=>{
        console.log(result);
        this.result = result.trans;
      },
      (error:any)=>{
        console.log(error);
      }
    )
  }

}
