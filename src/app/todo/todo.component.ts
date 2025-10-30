import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TodoService, Todo } from '../todo.service';
 
@Component({
  selector: 'app-todo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './todo.component.html',
  styleUrls: ['./todo.component.css']
})
export class TodoComponent implements OnInit {
  todos: Todo[] = [];
  newTodo: string = '';
 
  constructor(private todoService: TodoService) {}
 
  ngOnInit() {
    this.loadTodos();
  }
 
  loadTodos() {
    this.todoService.getTodos().subscribe((data) => {
      this.todos = data;
    });
  }
 
  addTodo() {
    if (!this.newTodo.trim()) return;
    const todo: Todo = { title: this.newTodo, completed: false };
    this.todoService.addTodo(todo).subscribe(() => {
      this.newTodo = '';
      this.loadTodos();
    });
  }
 
  deleteTodo(id: number) {
    this.todoService.deleteTodo(id).subscribe(() => {
      this.loadTodos();
    });
  }
 
  toggleComplete(todo: Todo) {
    todo.completed = !todo.completed;
    this.todoService.toggleTodo(todo.id!, todo).subscribe(() => {
      this.loadTodos();
    });
  }
}