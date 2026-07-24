// hecho por Luis Andres Villamarin Peña

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EquipoService } from './services/equipo.service';
import { Equipo } from './models/equipo';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  equipos: Equipo[] = [];

  codigoBuscar: string = '';

  nuevoEquipo: Equipo = {
    codigo: '',
    nombre: '',
    categoria: '',
    laboratorio: '',
    estado: '',
    responsable: ''
  };

  constructor(private equipoService: EquipoService) { }

  ngOnInit(): void {
    this.cargarEquipos();
  }

  cargarEquipos(): void {

  this.equipoService.obtenerEquipos().subscribe({

    next: (data) => {

      this.equipos = data;

      localStorage.setItem('equipos', JSON.stringify(data));

    },

    error: () => {

      const datos = localStorage.getItem('equipos');

      if (datos) {
        this.equipos = JSON.parse(datos);
      }

    }

  });

}
  buscarEquipo(): void {

    if (this.codigoBuscar.trim() === '') {
      this.cargarEquipos();
      return;
    }

    this.equipoService.obtenerEquipo(this.codigoBuscar).subscribe({
      next: (data) => {
        this.equipos = [data];
      },
      error: () => {
        alert('Equipo no encontrado');
      }
    });

  }

  guardarEquipo(): void {

    this.equipoService.agregarEquipo(this.nuevoEquipo).subscribe({
      next: () => {

        this.cargarEquipos();

        this.codigoBuscar = '';

        this.nuevoEquipo = {
          codigo: '',
          nombre: '',
          categoria: '',
          laboratorio: '',
          estado: '',
          responsable: ''
        };

        alert('Equipo registrado correctamente');

      },
      error: (err) => {
        console.error(err);
      }
    });

  }

  actualizarEstado(codigo: string): void {

  this.equipoService.actualizarEstado(codigo, {
    estado: 'En mantenimiento'
  }).subscribe({

    next: () => {
      alert('Estado actualizado correctamente');
      this.cargarEquipos();
    },

    error: (err) => {
      console.error(err);
    }

  });

}

}