import { TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { FormsModule } from '@angular/forms';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RouterTestingModule, FormsModule],
      declarations: [AppComponent]
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should have the correct title', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.title).toEqual('Todo List App');
  });

  it('should initialize with empty todos array', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.todos).toEqual([]);
    expect(app.newTodoText).toEqual('');
    expect(app.nextId).toEqual(1);
  });

  it('should add a new todo', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    
    app.newTodoText = 'Test todo';
    app.addTodo();
    
    expect(app.todos.length).toEqual(1);
    expect(app.todos[0].text).toEqual('Test todo');
    expect(app.todos[0].completed).toEqual(false);
    expect(app.newTodoText).toEqual('');
  });

  it('should not add empty todo', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    
    app.newTodoText = '   ';
    app.addTodo();
    
    expect(app.todos.length).toEqual(0);
  });

  it('should toggle todo completion', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    
    app.newTodoText = 'Test todo';
    app.addTodo();
    
    const todoId = app.todos[0].id;
    app.toggleTodo(todoId);
    
    expect(app.todos[0].completed).toEqual(true);
    
    app.toggleTodo(todoId);
    expect(app.todos[0].completed).toEqual(false);
  });

  it('should delete todo', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    
    app.newTodoText = 'Test todo';
    app.addTodo();
    
    const todoId = app.todos[0].id;
    app.deleteTodo(todoId);
    
    expect(app.todos.length).toEqual(0);
  });

  it('should calculate completed and remaining counts correctly', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    
    // Add some todos
    app.newTodoText = 'Todo 1';
    app.addTodo();
    app.newTodoText = 'Todo 2';
    app.addTodo();
    app.newTodoText = 'Todo 3';
    app.addTodo();
    
    // Complete one todo
    app.toggleTodo(app.todos[0].id);
    
    expect(app.completedCount).toEqual(1);
    expect(app.remainingCount).toEqual(2);
  });

  it('should clear completed todos', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    
    // Add some todos
    app.newTodoText = 'Todo 1';
    app.addTodo();
    app.newTodoText = 'Todo 2';
    app.addTodo();
    
    // Complete one todo
    app.toggleTodo(app.todos[0].id);
    
    app.clearCompleted();
    
    expect(app.todos.length).toEqual(1);
    expect(app.todos[0].completed).toEqual(false);
  });
});
