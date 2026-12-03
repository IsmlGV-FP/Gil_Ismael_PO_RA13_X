import { Injectable } from '@angular/core';

/** Sala que se puede reservar. */
export interface Sala {
  /** Identificador único, usado como `value` en los selectores. */
  id: string;
  /** Nombre visible. */
  nombre: string;
  /** Número máximo de asistentes. */
  aforo: number;
}

/** Proporciona las salas disponibles para reservar. */
@Injectable({ providedIn: 'root' })
export class SalasService {
  private readonly salas: readonly Sala[] = [
    { id: 'a1', nombre: 'Aula 1', aforo: 12 },
    { id: 'magna', nombre: 'Aula Magna', aforo: 60 },
    { id: 'lab', nombre: 'Laboratorio', aforo: 20 }
  ];

  /** Devuelve todas las salas. */
  getSalas(): readonly Sala[] {
    return this.salas;
  }

  /** Busca una sala por su id; `undefined` si no existe. */
  getSala(id: string): Sala | undefined {
    return this.salas.find(sala => sala.id === id);
  }
}
