function Ticket({ ticket }) {
  return (
    <div id="ticket">
      <h3>
        {ticket.id}. {ticket.title}
      </h3>
      <h3>{ticket.category.toUpperCase()}</h3>
      <h3>{ticket.priority.toUpperCase()}</h3>
      <p>{ticket.summary}</p>
    </div>
  );
}

export default Ticket;
