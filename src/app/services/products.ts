import { Injectable } from '@angular/core';

export interface Product{
  id: number;
  nombre: string;
  precio: number;
  imagen:string;

}

@Injectable({
  providedIn: 'root',
})



export class Products {

private products:Product[] = [

  {
    id:1,
    nombre: 'jhonson',
    precio:500,
    imagen:'/imagen/l.jpg'
  },

    {
    id:2,
    nombre: 'Medina',
    precio:500,
    imagen:'/imagen/q.jpg'
  }

]

  constructor(){}

  getproducts(): Product[]{
return this.products;
  }
}
