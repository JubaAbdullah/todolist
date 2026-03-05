import { useState } from "react";
import "./App.css";
import TodoList from "./TodoList";
import { TodosContext } from "./contexts/todosContext.js";
import { v4 as uuidv4 } from "uuid";
import { createTheme , ThemeProvider } from "@mui/material/styles";
const initialTodos = [
  {
    id: uuidv4(),
    title: "read a book",
    details: "afsd",
    isCompleted: false,
  },
  {
    id: uuidv4(),
    title: "read a book",
    details: "afsd",
    isCompleted: false,
  },
  {
    id: uuidv4(),
    title: "read a book",
    details: "afsd",
    isCompleted: false,
  },
];

function App() {
  const [todos, setTodos] = useState(initialTodos);
  const theme = createTheme({
    palette: {
      primary:{
        main: "#004d40",
        
      },
    }
  })
  return (
    <ThemeProvider theme={theme}>
      <div
      className="App"
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        background: "#191b1f",
      }}>
      <TodosContext.Provider value={{todos,setTodos}}>
        <TodoList />
      </TodosContext.Provider>
    </div>
    </ThemeProvider>
  );
}

export default App;
