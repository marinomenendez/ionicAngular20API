import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonContent, IonHeader, IonItem, IonLabel, IonList, IonTitle, IonToolbar } from '@ionic/angular/standalone';
import { Post } from '../models/post.model';

@Component({
  selector: 'app-portfolio',
  templateUrl: './portfolio.page.html',
  styleUrls: ['./portfolio.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, 
            IonCard, IonCardContent, IonCardHeader, IonCardTitle]
})
export class PortfolioPage implements OnInit {

  proyectos = [
    { nombre: 'App1', tecnologia: 'Ionic' },
    { nombre: 'App2', tecnologia: 'Angular' }
    ];

  constructor() {
    console.log("constructor portfolio");
  }

  ngOnInit() {
    console.log("ngOnOnit() portfolio");
    this.cargarPostsFromJsonplaceholder();
  }

  ngOnDestroy() {
    console.log("ngOnDestroy() portfolio");
  }

  post: Post[] = [];

  //funcion para consumir la api jsonplaceholder / posts
  async cargarPostsFromJsonplaceholder() {

    const url = 'https://jsonplaceholder.typicode.com/posts';

    const data = await fetch(url);

    const data_json = await data.json();

    this.post = data_json;

  }

}
