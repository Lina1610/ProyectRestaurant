import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  currentSlide = 0;
  slides = [
    {
      image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1920&q=80',
      title: 'Las Mejores Carnes',
      subtitle: 'Sabores auténticos a la parrilla'
    },
    {
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=1920&q=80',
      title: 'Tradición Parrillera',
      subtitle: 'Recetas familiares transmitidas por generaciones'
    },
    {
      image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=1920&q=80',
      title: 'Tu Lugar Favorito',
      subtitle: 'Ambiente perfecto para compartir'
    }
  ];

  constructor() { }

  ngOnInit(): void {
    this.autoSlide();
  }

  autoSlide() {
    setInterval(() => {
      this.nextSlide();
    }, 5000);
  }

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.slides.length;
  }

  prevSlide() {
    this.currentSlide = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
  }

  goToSlide(index: number) {
    this.currentSlide = index;
  }
}