import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import CheckIcon from "@mui/icons-material/Check";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import IconButton from "@mui/material/IconButton";
import ModeEditOutlineOutlinedIcon from "@mui/icons-material/ModeEditOutlineOutlined";
import { useContext, useState } from "react";
import { TodosContext } from "./contexts/todosContext.js";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";

export default function Todo({ todo, handelCheck }) {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showUpdateDialog, setShowUpdateDialog] = useState(false);
  const [updatedTodo, setUpdatedTodo] = useState({
    title: todo.title,
    details: todo.details,
  });
  const { todos, setTodos } = useContext(TodosContext);
  function handelCheckClick() {
    const updatedTodos = todos.map((t) => {
      if (t.id === todo.id) {
        t.isCompleted = !t.isCompleted;
      }
      return t;
    });
    setTodos(updatedTodos);
    localStorage.setItem("todos" , JSON.stringify(updatedTodos));

  }
  function handleDeleteClick() {
    setShowDeleteDialog(true);
  }

  function handleUpdateClick() {
    setShowUpdateDialog(true);
  }
  function handleClose() {
    setShowDeleteDialog(false);
  }
  function handleCloseAgree() {
    const updatedTodos = todos.filter((t) => {
      return t.id !== todo.id;
    });
    setTodos(updatedTodos);
    localStorage.setItem("todos" , JSON.stringify(updatedTodos));
  }
  function handleUpdateClose() {
    setShowUpdateDialog(false);
  }
  function handleUpdateCloseAgree() {
    const updatedTodos = todos.map((t) => {
      if (t.id === todo.id) {
        return {...t, title: updatedTodo.title, details: updatedTodo.details};
      } else {
        return t;
      }
    });
    setTodos(updatedTodos);
    localStorage.setItem("todos" , JSON.stringify(updatedTodos));
    setShowUpdateDialog(false);

  }
  return (
    <>
      {/* delete model  */}
      <Dialog
        open={showDeleteDialog}
        // slots={{
        //   transition: Transition,
        // }}
        keepMounted
        onClose={handleClose}
        aria-describedby="alert-dialog-slide-description">
        <DialogTitle>{"JA-ToDoList"}</DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-slide-description">
            Are you sure you want to delete?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Disagree</Button>
          <Button onClick={handleCloseAgree}>Agree</Button>
        </DialogActions>
      </Dialog>
      {/* delete model  */}
      {/* start update model */}
      <Dialog
        open={showUpdateDialog}
        // slots={{
        //   transition: Transition,
        // }}
        keepMounted
        onClose={handleUpdateClose}
        aria-describedby="alert-dialog-slide-description">
        <DialogTitle>{"JA-ToDoList"}</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            required
            margin="dense"
            id="name"
            label="Title Task"
            fullWidth
            variant="standard"
            value={updatedTodo.title}
            onChange={(e) => {
              setUpdatedTodo({...updatedTodo, title: e.target.value });
            }}
          />
          <TextField
            autoFocus
            required
            margin="dense"
            id="name"
            label="details Task"
            fullWidth
            variant="standard"
            value={updatedTodo.details}
            onChange={(e) => {
              setUpdatedTodo({...updatedTodo, details: e.target.value });
            }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleUpdateClose}>Disagree</Button>
          <Button onClick={handleUpdateCloseAgree}>Agree</Button>
        </DialogActions>
      </Dialog>
      {/* end update model */}
      <Card
        className="todoCard"
        sx={{
          Width: "100%",
          background: "#283593",
          color: "white",
          marginTop: 5,
        }}>
        <CardContent>
          <Grid container spacing={2} style={{justifyContent:"space-between"}}>
            <Grid sx={8}>
              <Typography gutterBottom variant="h5" sx={{ textAlign: "left" , textDecoration: todo.isCompleted ? "line-through" : "none" }}>
                {todo.title}
              </Typography>
              <Typography gutterBottom variant="h6" sx={{ textAlign: "left" }}>
                {todo.details}
              </Typography>
            </Grid>
            {/* icon buttons */}
            <Grid
              sx={4}
              display="flex"
              justifyContent="space-between"
              alignItems="center">
              {/* check button */}
              <IconButton
                onClick={() => {
                  handelCheckClick();
                }}
                className="iconButtons"
                aria-label="delete"
                style={{
                  color: todo.isCompleted ? "white" : "#8bc34a",
                  background: todo.isCompleted ? "#8bc34a" : "white",
                  border: "solid #8bc34a 3px",
                  marginRight:"20px",
                }}>
                <CheckIcon />
              </IconButton>
              {/* check button */}
              {/*start update button */}
              <IconButton
                className="iconButtons"
                aria-label="delete"
                style={{
                  color: "#1769aa",
                  background: "white",
                  border: "solid #1769aa 3px",
                  marginRight:"20px",
                }}
                onClick={handleUpdateClick}>
                <ModeEditOutlineOutlinedIcon />
              </IconButton>
              {/*end update button */}
              {/*start delete button */}
              <IconButton
                className="iconButtons"
                aria-label="delete"
                style={{
                  color: "#b23c17",
                  background: "white",
                  border: "solid #b23c17 3px",
                }}
                onClick={handleDeleteClick}>
                <DeleteOutlineOutlinedIcon />
              </IconButton>
              {/* end delete button */}
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </>
  );
}
