import { useState } from 'react';

function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState('');
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState('');
  const [error, setError] = useState('');

  const handleAdd = () => {
    const trimmedText = text.trim();

   
    if (trimmedText === '') {
      setError('Task cannot be empty');
      return;
    }

    const isDuplicate = todos.some(
      (todo) => todo.text.toLowerCase() === trimmedText.toLowerCase()
    );
    if (isDuplicate) {
      setError('Task already exists');
      return;
    }

    const newTodo = { id: Date.now(), text: trimmedText };
    setTodos([...todos, newTodo]);
    setText('');
    setError('');
  };

  const handleDelete = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const handleEdit = (id, currentText) => {
    setEditId(id);
    setEditText(currentText);
    setError('');
  };

  const handleSave = (id) => {
    const trimmedEditText = editText.trim();

    if (trimmedEditText === '') {
      setError('Edited task cannot be empty');
      return;
    }

    const isDuplicate = todos.some(
      (todo) =>
        todo.id !== id &&
        todo.text.toLowerCase() === trimmedEditText.toLowerCase()
    );
    if (isDuplicate) {
      setError('Another task with the same name exists');
      return;
    }

    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, text: trimmedEditText } : todo
      )
    );
    setEditId(null);
    setEditText('');
    setError('');
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#1e1e1e',
        color: 'white',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '400px',
          padding: '20px',
          backgroundColor: '#2c2c2c',
          borderRadius: '10px',
          boxShadow: '0 0 10px rgba(0,0,0,0.5)',
        }}
      >
        <h1 style={{ textAlign: 'center' }}>To-Do App</h1>

        
        {error && (
          <p style={{ color: 'red', marginBottom: '10px', textAlign: 'center' }}>
            {error}
          </p>
        )}

        <div style={{ display: 'flex', marginBottom: '20px' }}>
          <input
            type="text"
            placeholder="Add a task"
            value={text}
            onChange={(e) => setText(e.target.value)}
            style={{ flex: 1, padding: '8px' }}
          />
          <button
            onClick={handleAdd}
            style={{ padding: '8px 12px', marginLeft: '8px', cursor: 'pointer' }}
          >
            Add
          </button>
        </div>

        <ul style={{ listStyle: 'none', padding: 0 }}>
          {todos.map((todo) => (
            <li key={todo.id} style={{ marginBottom: '10px' }}>
              {editId === todo.id ? (
                <>
                  <input
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    style={{ padding: '5px' }}
                  />
                  <button
                    onClick={() => handleSave(todo.id)}
                    style={{ marginLeft: '5px' }}
                  >
                    Save
                  </button>
                </>
              ) : (
                <>
                  {todo.text}
                  <button
                    onClick={() => handleEdit(todo.id, todo.text)}
                    style={{ marginLeft: '10px' }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(todo.id)}
                    style={{ marginLeft: '5px' }}
                  >
                    Delete
                  </button>
                </>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;


