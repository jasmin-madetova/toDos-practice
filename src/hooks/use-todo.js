import { useEffect, useState } from "react";
import { api } from "../api/api";

export const useTodos = () => {
    const [todos, setTodos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const deleteTodo = async (id) => {
        try {
            await api.delete(`/todos/${id}`);

            setTodos((prev) =>
                prev.filter((todo) => todo.id !== id)
            );
        } catch (err) {
            throw new Error("Ошибка!");
        }
    };

    const fetchTodos = async () => {
        try {
            setLoading(true);
            const res = await api.get('/todos');
            setTodos(res.data);
        } catch (err) {
            setError('Не удалось загрузить задачи');
        } finally {
            setLoading(false);
        }
    };

    const addTodo = async (title) => {
        try {
            const newTodo = { title, completed: false };
            const res = await api.post('/todos', newTodo);
            setTodos((prev) => [...prev, res.data]);
            return res.data;
        } catch (err) {
            throw new Error('Ошибка при создании задачи');
        }
    };

    useEffect(() => {
        fetchTodos();
    }, []);

    const toggleTodo = async (id, completed) => {
        try {
            const res = await api.patch(`/todos/${ id }`, {
                completed: !completed
            });

            setTodos((prev) =>
                prev.map((todo) =>
                    todo.id === id ? res.data : todo
                )
            );
        } catch (err) {
            throw new Error("Ошибка при обновлении задачи");
        }
    };

    return { todos, loading, error, addTodo, deleteTodo, toggleTodo, refetch: fetchTodos };
};
