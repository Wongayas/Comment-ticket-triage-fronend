// TicketPage.jsx
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import Ticket from "./Ticket";

function TicketPage() {
  const { id } = useParams();
  const [ticket, setTicket] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get(`https://comment-to-ticket-triage.onrender.com/tickets/${id}`)
      .then((res) => setTicket(res.data))
      .catch((err) =>
        setError(
          err.response?.status === 404
            ? "Ticket not found"
            : "Something went wrong",
        ),
      );
  }, []);

  if (error) return <p>{error}</p>;
  if (!ticket) return <p>Loading…</p>;
  return <Ticket key={ticket.id} ticket={ticket} />;
}

export default TicketPage;
