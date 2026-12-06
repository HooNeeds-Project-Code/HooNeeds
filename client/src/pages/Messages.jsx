// TODO: Conversation list + chat window
import { useState } from 'react';
import { Link, NavLink, useParams } from 'react-router-dom';
import './Messages.css';

const conversations = [
  { id: 'mini-fridge', item: 'Mini fridge', name: 'Alex', message: 'Hi! Yes, the mini fridge is still available.' },
  { id: 'writing-desk', item: 'Writing desk', name: 'Jordan', message: 'The desk is 36 inches wide.' },
];

export default function Messages() {
  const { conversationId } = useParams();
  const conversation = conversationId
    ? conversations.find(({ id }) => id === conversationId)
    : conversations[0];
  const [replies, setReplies] = useState({});

  function addReply(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const reply = new FormData(form).get('reply').trim();
    if (!reply) return;

    const { id } = conversation;
    setReplies((previous) => ({ ...previous, [id]: [...(previous[id] ?? []), reply] }));
    form.reset();
  }

  return (
    <section className="page-shell messages-page" aria-labelledby="messages-title">
      <header>
        <h1 id="messages-title">Messages</h1>
        <p>Explore sample conversations. Demo replies stay on this page and aren’t sent.</p>
      </header>
      <div className="message-layout">
        <nav className="message-inbox" aria-label="Sample conversations">
          <h2>Inbox</h2>
          {conversations.map(({ id, item, name }) => (
            <NavLink
              key={id}
              to={`/messages/${id}`}
              className={conversation?.id === id ? 'selected-conversation' : undefined}
            >
              <strong>{item}</strong>
              <span>{name}</span>
            </NavLink>
          ))}
        </nav>

        <section className="message-thread" aria-label="Conversation">
          {conversation ? (
            <>
              <h2>{conversation.item}</h2>
              <ul className="message-list" aria-live="polite">
                <li><strong>{conversation.name}</strong><p>{conversation.message}</p></li>
                {(replies[conversation.id] ?? []).map((reply, index) => (
                  <li className="demo-reply" key={index}><strong>You</strong><p>{reply}</p></li>
                ))}
              </ul>
              <form key={conversation.id} className="message-compose" onSubmit={addReply}>
                <label htmlFor="demo-reply">Demo reply</label>
                <textarea id="demo-reply" name="reply" rows="2" maxLength={500} required />
                <button type="submit">Add demo reply</button>
              </form>
            </>
          ) : (
            <>
              <h2>Conversation not found</h2>
              <Link to="/messages">Back to Messages</Link>
            </>
          )}
        </section>
      </div>
    </section>
  );
}
