import { Button, Checkbox, Container, Flex, Loader, Paper, Stack, Text, TextInput } from "@mantine/core";
import { useTodos } from "../hooks/use-todo";
import { useForm } from "react-hook-form";

export const Todo = () => {
    const { todos, loading, addTodo, deleteTodo, toggleTodo } = useTodos();
    const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({ defaultValues: { title: '' } });

    const onSubmit = async (data) => {
        try {
            await addTodo(data.title);
            reset();
        } catch (error) {
            console.error(error);
        }
    };

    const handleDelete = async (id) => {
        try {
            await deleteTodo(id);
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <Container mt={'md'}>
            <Stack>

                <form onSubmit={handleSubmit(onSubmit)}>
                    <Flex gap={'md'} align={'flex-start'}>

                        <TextInput
                            placeholder="Введите задачу"
                            w={'100%'}
                            error={errors.title?.message}
                            {...register("title", {
                                required: "Введите текст!",
                                minLength: {
                                    value: 2,
                                    message: "Длина должна быть больше двух символов"
                                }
                            })}
                        />

                        <Button
                            type="submit"
                            loading={isSubmitting}
                        >
                            Добавить
                        </Button>

                    </Flex>
                </form>

                <Paper withBorder p={'md'}>

                    {loading ? (
                        <Flex justify="center">
                            <Loader size="sm" />
                        </Flex>

                    ) : todos.length === 0 ? (
                        <Text>
                            Задач пока нет
                        </Text>

                    ) : (
                        <Stack gap="sm">
                            {todos.map((todo) => (
                                <Flex
                                    key={todo.id}
                                    align="center"
                                    gap="sm"
                                >
                                    <Checkbox
                                        checked={todo.completed}
                                        onChange={() => toggleTodo(todo.id, todo.completed)}
                                    />

                                    <Text
                                        td={
                                            todo.completed
                                                ? 'line-through'
                                                : 'none'
                                        }
                                        flex={1}
                                    >
                                        {todo.title}
                                    </Text>

                                    <Button
                                        color="red"
                                        onClick={() => handleDelete(todo.id)}
                                    >Удалить</Button>
                                </Flex>
                            ))}

                        </Stack>
                    )}
                </Paper>
            </Stack>
        </Container>
    );
};