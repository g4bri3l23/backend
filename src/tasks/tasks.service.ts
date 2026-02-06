import { Injectable } from '@nestjs/common';

export interface User {
  name: string;
  age: number;
}

@Injectable()
export class TasksService {
  private tasks = [];

  getTasks() {
    return this.tasks;
  }

  createTask() {
    return 'Creando Tareas';
  }

  updateTask() {
    return 'Actualizando tareas';
  }

  deleteTask() {
    return 'Eliminando tareas';
  }

  updateTaskStatus() {
    return 'Actulizando el estado de una tarea';
  }
}
