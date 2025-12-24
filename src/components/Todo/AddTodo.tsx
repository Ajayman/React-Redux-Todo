import { type FormEvent, useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../../features/todo/todoSlice";
export function AddTodo() {
    const [input, setInput] = useState("");
    const dispatch = useDispatch();
    function handleFormSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        dispatch(addTodo(input));
        setInput("");
        // const todoItem = { id: Math.random().toString(), text: input };
        // setTodos([...todos, todoItem]);
    }
    return (
        <form onSubmit={(e)=> handleFormSubmit(e)}>
            <input type="text" value={input} onChange={(e) => setInput(e.target.value)} />
            <button type="submit">Add Todo</button>
        </form>
    )
}