import { useState } from "react";
import styled from "styled-components";
import type { ThemeType } from "../../styles/themes";
import { Check, X } from "lucide-react";

const Container = styled.div<{ theme: ThemeType }>`
  display: flex;
  flex-direction: column;
  height: 100%;
  color: ${({ theme }) => theme.text};
`;

const Title = styled.h3`
  margin: 0 0 16px 0;
`;

const TodoList = styled.ul`
  list-style: none;
  padding: 0;
  flex: 1;
  overflow-y: auto;
`;

const TodoItem = styled.li`
  display: flex;
  align-items: center;
  margin-bottom: 8px;
`;

const Checkbox = styled.input`
  margin-right: 8px;
`;

const TodoText = styled.span<{ completed: boolean }>`
  flex: 1;
  text-decoration: ${({ completed }) => (completed ? "line-through" : "none")};
`;

const AddTodo = styled.div`
  display: flex;
  margin-top: 16px;
`;

const Input = styled.input`
  flex: 1;
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
`;

const Button = styled.button<{ theme: ThemeType }>`
  margin-left: 8px;
  padding: 8px 12px;
  background: ${({ theme }) => theme.primary};
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;

  &:hover {
    opacity: 0.8;
  }
`;

interface Todo {
  id: string;
  text: string;
  completed: boolean;
}

interface Props {
  data: Todo[];
  onDataChange?: (data: Todo[]) => void;
}

export const TodoWidget = ({ data, onDataChange }: Props) => {
  const [newTodo, setNewTodo] = useState("");

  const addTodo = () => {
    if (!newTodo.trim() || !onDataChange) return;
    const todo: Todo = {
      id: Date.now().toString(),
      text: newTodo,
      completed: false,
    };
    onDataChange([...data, todo]);
    setNewTodo("");
  };

  const toggleTodo = (id: string) => {
    if (!onDataChange) return;
    const updated = data.map((t) =>
      t.id === id ? { ...t, completed: !t.completed } : t
    );
    onDataChange(updated);
  };

  const deleteTodo = (id: string) => {
    if (!onDataChange) return;
    const updated = data.filter((t) => t.id !== id);
    onDataChange(updated);
  };

  return (
    <Container>
      <Title>Todo List</Title>
      <TodoList>
        {data.map((todo) => (
          <TodoItem key={todo.id}>
            <Checkbox
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}
              disabled={!onDataChange}
            />
            <TodoText completed={todo.completed}>{todo.text}</TodoText>
            {onDataChange && <Button onClick={() => deleteTodo(todo.id)}><X size={16} /></Button>}
          </TodoItem>
        ))}
      </TodoList>
      <AddTodo>
        <Input
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Add new todo"
          onKeyPress={(e) => e.key === "Enter" && addTodo()}
          disabled={!onDataChange}
        />
        {onDataChange && <Button onClick={addTodo}>Add</Button>}
      </AddTodo>
    </Container>
  );
};