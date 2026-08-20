import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import {
    addTodo,
    toggleTodo,
    deleteTodo,
} from '../store/todoSlice';

function TodoList() {
    const [text, setText] = useState('');

    const todos = useSelector((state) => state.todos.todos);

    const dispatch = useDispatch();

    const handleAddTodo = () => {
        if (!text.trim()) return;

            dispatch(addTodo(text));

            setText('');
    };

    return (
        <div className="todo">
            <h1>Todo List</h1>

            <div className="todo-form">
                <input
                    type="text"
                    placeholder="Введите задачу..."
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                />

                <button onClick={handleAddTodo}>
                    Добавить
                </button>
            </div>

            <div className="todo-list">
                {todos.length === 0 ? (
                    <p>Задач пока нет</p>
                ) : (
                  todos.map((todo) => (
                    <div className="todo-item" key={todo.id}>
                        <span
                        className={todo.completed ? "completed" : ""}
                        onClick={() => dispatch(toggleTodo(todo.id))}
                        >
                            {todo.text}
                        </span>

                        <button
                            onClick={() => dispatch(deleteTodo(todo.id))}
                        >
                            Удалить
                        </button>
                    </div>
                ))
            )}
          </div>
        </div>
    );
}

export default TodoList;