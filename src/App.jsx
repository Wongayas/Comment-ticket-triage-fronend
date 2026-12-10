import "./App.css";
import { Route, Routes } from "react-router-dom";
import Comments from "./Comments";
import Tickets from "./Tickets";
import SubmissionForm from "./Submissions";
import Header from "./Header";
import TicketPage from "./TicketPage";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Comments />} />
        <Route path="/tickets" element={<Tickets />} />
        <Route path="/tickets/:id" element={<TicketPage />} />
        <Route path="/submission" element={<SubmissionForm />} />
      </Routes>
    </>
  );
}

export default App;
