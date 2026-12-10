import { useState, useEffect } from "react";
import axios from "axios";
import Ticket from "./Ticket";
import { Link } from "react-router-dom";

function Tickets() {
  const [tickets, setTickets] = useState([]);
  useEffect(() => {
    axios
      .get("https://comment-to-ticket-triage.onrender.com/tickets")
      .then((res) => {
        console.log(res.data);
        setTickets(res.data);
      });
  }, []);

  return (
    <>
      {tickets.length === 0 ? (
        "There are no tickets yet"
      ) : (
        <div id="tickets">
          {tickets.map((ticket) => {
            return (
              <Link to={`/tickets/${ticket.id}`}>
                <Ticket key={ticket.id} ticket={ticket} />
              </Link>
            );
          })}
        </div>
      )}
    </>
  );
}
export default Tickets;
