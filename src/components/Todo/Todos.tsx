import { useSelector } from "react-redux"
import { type RootState } from "../../app/store"
export function Todos() {
    const todos = useSelector((state: RootState) => state.todo.todos)
    return (
        <div>
            {todos.map((item) => {
                return (
                    <p key={item.id}>{item.text}</p>
                )
            }
            )}
        </div>
    )
}