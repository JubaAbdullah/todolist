import * as React from "react";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Todo from "./Todo";
import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";
import { TodosContext } from "./contexts/todosContext.js";

import { useContext, useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";

export default function TodoList() {
  const { todos, setTodos } = useContext(TodosContext);
  const [titleInput, setTitleInput] = useState("");
  const [displayTodosType, setDisplayTodosType] = useState("all");

  const completedTodos = todos.filter((t) => {
    return t.isCompleted;
  });
  const noTcompletedTodos = todos.filter((t) => {
    return !t.isCompleted;
  });
  let todosToBeRendered = todos;
  if (displayTodosType === "completed") {
    todosToBeRendered = completedTodos;
  } else if (displayTodosType === "none-completed") {
    todosToBeRendered = noTcompletedTodos;
  } else {
    todosToBeRendered = todos;
  }
  const todosJSX = todosToBeRendered.map((t) => {
    return <Todo key={t.id} todo={t} />;
  });

  useEffect(() => {
    const storageTodos = JSON.parse(localStorage.getItem("todos")) ?? [];
    setTodos(storageTodos);
  }, [setTodos]);
  function handelAddClick() {
    const newTodo = {
      id: uuidv4(),
      title: titleInput,
      details: "afsd",
      isCompleted: false,
    };
    const updatedTodos = [...todos, newTodo];
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
  }
  function changeDisplayedType(e) {
    setDisplayTodosType(e.target.value);
  }
  return (
    <Container maxWidth="sm">
      <Card
        sx={{ minWidth: 275 }}
        style={{
          maxHeight: "90vh",
          overflow: "scroll",
        }}>
        <CardContent>
          <Typography gutterBottom variant="h2">
            My Tasks
            <Divider />
          </Typography>
          {/* buttons */}
          <ToggleButtonGroup
            value={displayTodosType}
            exclusive
            onChange={changeDisplayedType}
            aria-label="text alignment"
            color="primary">
            <ToggleButton value="all" aria-label="left aligned">
              All
            </ToggleButton>
            <ToggleButton value="completed" aria-label="centered">
              Done
            </ToggleButton>
            <ToggleButton value="none-completed" aria-label="right aligned">
              Not done
            </ToggleButton>
          </ToggleButtonGroup>
          {/* buttons */}
          {/* todos */}
          {todosJSX}
          {/* todos */}
          {/* input + add */}
          <Grid   container spacing={2} style={{ marginTop: "20px"  }}>
            <Grid sx={8}>
              <TextField
                style={{ width:"100%" }}
                id="outlined-basic"
                label="Task Title"
                variant="outlined"
                value={titleInput}
                onChange={(e) => {
                  setTitleInput(e.target.value);
                }}
              />
            </Grid>
            <Grid sx={4}>
              <Button
                style={{
                  width:"100%",
                  height: "100%",
                  borderRadius: "8px",
                  textTransform: "capitalize",
                }}
                variant="contained"
                onClick={() => {
                  handelAddClick();
                }} 
                disabled={titleInput.length=== 0}
                >
                add
              </Button>
            </Grid>
          </Grid>
          {/* input + add */}
        </CardContent>
      </Card>
    </Container>
  );
}
