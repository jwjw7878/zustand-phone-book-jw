import "./App.css";
import { Grid } from "@mui/material";
import ContactList from "./components/ContactList";
import ContactForm from "./components/ContactForm";

function App() {
  return (
    <>
      <h1 className="title">Phone-Book</h1>
      <Grid container spacing={{ xs: 4, sm: 2 }}>
        <Grid size={{ xs: 12, sm: 6 }}>
          <ContactForm />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <ContactList />
        </Grid>
      </Grid>
    </>
  );
}

export default App;
