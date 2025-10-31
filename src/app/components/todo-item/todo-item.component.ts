import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Todo } from '../../models/todo.interface';

@Component({
  selector: 'app-todo-item',
  templateUrl: './todo-item.component.html',
  styleUrls: ['./todo-item.component.scss']
})
export class TodoItemComponent {
  @Input() todo!: Todo;
  @Output() toggleTodo = new EventEmitter<number>();
  @Output() deleteTodo = new EventEmitter<number>();

  onToggle(): void {
    this.toggleTodo.emit(this.todo.id);
  }

  onDelete(): void {
    this.deleteTodo.emit(this.todo.id);
  }
}