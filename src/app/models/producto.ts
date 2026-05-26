export class Producto {
    id: string;
    urlimagen: string;
    nombre: string;
    descripcion: string;
    precio: number;
    activo: boolean;
    constructor(id: string, urlimagen: string, nombre: string, descripcion: string, precio: number, activo: boolean){
        this.id = id;
        this.urlimagen = urlimagen;
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.precio = precio;
        this.activo = activo;
    }
}
