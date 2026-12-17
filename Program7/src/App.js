import { useState, useEffect } from 'react';

function App() {
  const [users, setUsers]     = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  // useEffect with [] runs ONCE, after the first render (mount)
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(data => {
        setUsers(data);          // store fetched data in state
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);   // empty dependency array -> fetch on load only

  if (loading) return <h3>Loading users...</h3>;
  if (error)   return <h3 style={{color:'red'}}>Error: {error}</h3>;

  return (
    <div style={{ fontFamily: 'Arial', margin: 30 }}>
      <h2>User Dashboard - fetched via useEffect()</h2>
      {users.map(u => (
        <div key={u.id}
             style={{ border: '1px solid #ccc', borderRadius: 8,
                      padding: 12, marginBottom: 10 }}>
          <b style={{ color: '#1976d2' }}>{u.name}</b>
          <p>{u.email} | City: {u.address.city}</p>
        </div>
      ))}
    </div>
  );
}
export default App;
