import { useDispatch, useSelector } from "react-redux";
import { AddTodo } from "./components/Todo/AddTodo";
import { Todos } from "./components/Todo/Todos";
import { Count } from "./components/Count/Counts";
import { changeTheme } from "./features/theme/themeSlice";
import type { RootState } from "./app/store";
import { useGetPokemonByNameQuery } from "./query/pokemon";
function App() {
  const dispatch = useDispatch();
  function handleThemeChange() {
    if (theme === "light") {
      dispatch(changeTheme("dark"));
    } else if (theme === "dark") {
      dispatch(changeTheme("light"));
    }
  }
  const { data, isLoading } = useGetPokemonByNameQuery("pikachu");
 
  // Generic Function Example
  function getData<IdType>(id: IdType): { id: IdType; name: string; address: string } {
    return {
      id: id,
      name: "Pikachu",
      address: "kamalbinayak"
    }
  }
  const user1 = getData("1234")
//   Generic Function Example End


  const theme = useSelector((state: RootState) => state.theme.theme)
  return (
    <div>
      <h1>Redux -  Todo App</h1>
      {isLoading ? (
        <p>Loading...</p>
      ) : (
        data?.abilities.map((item) => {
          return <p key={item.ability.name}>{item.ability.name}</p>
        }))
      }
      <button onClick={handleThemeChange}>I change to {theme} Theme</button>
      <AddTodo />
      <Todos />
      <Count />
    </div>
  )
}


export default App;




















// import { useState } from "react";

// type Todo = {
//   id: string;
//   text: string
// }

// type User<IdType> = {
//   id: IdType;
//   name?: string;
//   email?: string;
// }

// const user1:User<number> ={
//   id: 1,
// }

// const user2:User<string> ={
//   id: "2",
// }

// const user3 = {
//   name: "John",
//   email: "4u3tG@example.com"
// }
// type userType3 = typeof user3

// function App() {
//   const [input, setInput] = useState("");
//   const [todos, setTodos] = useState<Todo[]>([]);
//   function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
//     e.preventDefault();
//     setTodos([...todos, { id: Math.random().toString(), text: input }]);
//   }
//   function handleTodoDelete(id: string) {
//     const filteredTodos = todos.filter((todo) => todo.id !== id);
//     setTodos(filteredTodos);
//   }
//   return (<div>
//     <h1>Welcome to TODO App</h1>
//     <form onSubmit={(e) => handleSubmit(e)}>
//       <input type="text" onChange={(e) => setInput(e.target.value)} />
//       <button type="submit">Submit</button>
//     </form>
//     <div>
//       {todos.map((todo) => {
//         return <div>
//           <p key={todo.id}>{todo.text} </p>
//           <button onClick={()=> handleTodoDelete(todo.id)}>Delete</button>
//           </div>
//       })}
//     </div>
//   </div>
//   );
// }

// export default App;