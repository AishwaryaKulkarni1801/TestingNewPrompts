import { Component } from '@angular/core';
import { Todo } from './models/todo.interface';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'Todo List App';
  newTodoText = '';
  todos: Todo[] = [];
  nextId = 1;

  // Add a new todo
  addTodo(): void {
    if (this.newTodoText.trim()) {
      const newTodo: Todo = {
        id: this.nextId++,
        text: this.newTodoText.trim(),
        completed: false
      };
      this.todos.push(newTodo);
      this.newTodoText = '';
    }
  }

  // Toggle todo completion status
  toggleTodo(id: number): void {
    const todo = this.todos.find(t => t.id === id);
    if (todo) {
      todo.completed = !todo.completed;
    }
  }

  // Delete a todo
  deleteTodo(id: number): void {
    this.todos = this.todos.filter(t => t.id !== id);
  }

  // Get completed todos count
  get completedCount(): number {
    return this.todos.filter(t => t.completed).length;
  }

  // Get remaining todos count
  get remainingCount(): number {
    return this.todos.filter(t => !t.completed).length;
  }

  // Clear all completed todos
  clearCompleted(): void {
    this.todos = this.todos.filter(t => !t.completed);
  }
}
