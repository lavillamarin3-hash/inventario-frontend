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

  // hecho por Luis Andres Villamarin Peña - Lista de equipos
  equipos: Equipo[] = [];

  // hecho por Luis Andres Villamarin Peña - Código de búsqueda
  codigoBuscar: string = '';

  // hecho por Luis Andres Villamarin Peña - Equipo seleccionado
  equipoSeleccionado: Equipo | null = null;

  // hecho por Luis Andres Villamarin Peña - Total de préstamos realizados
  totalPrestamos: number = 0;

  // hecho por Luis Andres Villamarin Peña - Modo oscuro
  modoOscuro: boolean = false;

  constructor(private equipoService: EquipoService) { }

  // hecho por Luis Andres Villamarin Peña
  ngOnInit(): void {
    this.cargarEquipos();
  }

  // hecho por Luis Andres Villamarin Peña
  cambiarTema(): void {
    this.modoOscuro = !this.modoOscuro;
  }

  // hecho por Luis Andres Villamarin Peña - Cargar todos los equipos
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

  // hecho por Luis Andres Villamarin Peña - Buscar equipo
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

  // hecho por Luis Andres Villamarin Peña - Seleccionar equipo
  seleccionarEquipo(equipo: Equipo): void {

    this.equipoSeleccionado = { ...equipo };

  }

  // hecho por Luis Andres Villamarin Peña - Registrar préstamo
  registrarPrestamo(codigo: string): void {

    this.equipoService.actualizarEstado(codigo, {

      estado: 'Prestado'

    }).subscribe({

      next: () => {

        const equipo = this.equipos.find(e => e.codigo === codigo);

        if (equipo) {

          equipo.estado = 'Prestado';

          this.equipoSeleccionado = { ...equipo };

        }

        this.totalPrestamos++;

        alert('Préstamo registrado correctamente.');

      },

      error: (err) => {

        console.error(err);

      }

    });

  }

}