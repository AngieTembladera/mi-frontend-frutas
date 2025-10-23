import { Component, OnInit } from '@angular/core';
import { FrutasService } from './services/frutas.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  frutas: any[] = [];
  nombre = '';
  precio: number | null = null;
  color = '';
  editando = false;
  frutaEditandoId: string | null = null;

  constructor(private frutasService: FrutasService) {}

  ngOnInit(): void {
    this.cargarFrutas();
  }

  cargarFrutas(): void {
    this.frutasService.obtenerFrutas().subscribe({
      next: (data: any[]) => this.frutas = data,
      error: (err: any) => console.error('Error al cargar frutas:', err)
    });
  }

  guardarFruta(): void {
    if (!this.nombre) return;

    const fruta = {
      nombre: this.nombre,
      precio: this.precio,
      color: this.color
    };

    if (this.editando && this.frutaEditandoId) {
      this.frutasService.actualizarFruta(this.frutaEditandoId, fruta).subscribe({
        next: () => { this.resetForm(); this.cargarFrutas(); },
        error: (err: any) => console.error('Error actualizar:', err)
      });
    } else {
      this.frutasService.agregarFruta(fruta).subscribe({
        next: () => { this.resetForm(); this.cargarFrutas(); },
        error: (err: any) => console.error('Error agregar:', err)
      });
    }
  }

  editarFruta(fruta: any): void {
    this.editando = true;
    this.frutaEditandoId = fruta._id;
    this.nombre = fruta.nombre;
    this.precio = fruta.precio;
    this.color = fruta.color;
  }

  eliminarFruta(id: string): void {
    this.frutasService.eliminarFruta(id).subscribe({
      next: () => this.cargarFrutas(),
      error: (err: any) => console.error('Error eliminar:', err)
    });
  }

  resetForm(): void {
    this.nombre = '';
    this.precio = null;
    this.color = '';
    this.editando = false;
    this.frutaEditandoId = null;
  }
}
