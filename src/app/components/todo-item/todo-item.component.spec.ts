import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TodoItemComponent } from './todo-item.component';
import { Todo } from '../../models/todo.interface';

describe('TodoItemComponent', () => {
  let component: TodoItemComponent;
  let fixture: ComponentFixture<TodoItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TodoItemComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(TodoItemComponent);
    component = fixture.componentInstance;
    
    // Set up a test todo
    component.todo = {
      id: 1,
      text: 'Test Todo',
      completed: false
    };
    
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display todo text', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.todo-text')?.textContent?.trim()).toBe('Test Todo');
  });

  it('should emit toggleTodo event when checkbox is clicked', () => {
    jest.spyOn(component.toggleTodo, 'emit');
    
    const checkbox = fixture.nativeElement.querySelector('.todo-checkbox') as HTMLInputElement;
    checkbox.click();
    
    expect(component.toggleTodo.emit).toHaveBeenCalledWith(1);
  });

  it('should emit deleteTodo event when delete button is clicked', () => {
    jest.spyOn(component.deleteTodo, 'emit');
    
    const deleteBtn = fixture.nativeElement.querySelector('.delete-btn') as HTMLButtonElement;
    deleteBtn.click();
    
    expect(component.deleteTodo.emit).toHaveBeenCalledWith(1);
  });

  it('should apply completed class when todo is completed', () => {
    component.todo.completed = true;
    fixture.detectChanges();
    
    const todoItem = fixture.nativeElement.querySelector('.todo-item');
    const todoText = fixture.nativeElement.querySelector('.todo-text');
    
    expect(todoItem?.classList.contains('completed')).toBeTruthy();
    expect(todoText?.classList.contains('completed')).toBeTruthy();
  });
});