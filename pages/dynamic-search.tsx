import { useState, useEffect, ChangeEvent } from 'react';

// Define the type for a user object
interface User {
  name: string;
  email: string;
  phone: string;
}

export default function DynamicSearch() {
  const [data, setData] = useState<User[]>([]); // Store fetched data
  const [filteredData, setFilteredData] = useState<User[]>([]); // Store filtered results
  const [searchTerm, setSearchTerm] = useState<string>(''); // Search input state

  // Fetch data on component mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('https://www.plugflare.com/cpm/formapi2.php');
        const json: User[] = await response.json();
        setData(json);
        setFilteredData(json); // Initially display all data
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, []);

 
// Handle search input change
const handleSearch = (event: ChangeEvent<HTMLInputElement>) => {
  const value = event.target.value; // Keep the search term as-is (preserving case)
  setSearchTerm(value);

  // Filter data based on search input without converting to lowercase
  const results = data.filter((user) =>
    user.name.includes(value) || // Check if name contains the search term
    user.email.includes(value) || // Check if email contains the search term
    user.phone.includes(value) // Check if phone contains the search term
  );
  setFilteredData(results);
};


  // Sorting function
  const sortBy = (key: keyof User) => {
    const sortedData = [...filteredData].sort((a, b) =>
      a[key].localeCompare(b[key])
    );
    setFilteredData(sortedData);
  };

  // Highlight matching text in search results
  const highlightText = (text: string, query: string) => {
    const parts = text.split(new RegExp(`(${query})`, 'gi'));
    return parts.map((part, index) =>
      part.toLowerCase() === query.toLowerCase() ? (
        <span key={index} style={{ backgroundColor: 'yellow' }}>{part}</span>
      ) : (
        part
      )
    );
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Dynamic Search</h1>
      <input
        type="text"
        value={searchTerm}
        onChange={handleSearch}
        placeholder="Search by name..."
        style={{
          marginBottom: '20px',
          padding: '10px',
          width: '300px',
          border: '1px solid lightgray',
          borderRadius: '4px',
          color: '#000', // Ensures text color is black
          backgroundColor: '#fff', // Ensures the background is white
        }}
      />
      <div>
        <button onClick={() => sortBy('name')}>Sort by Name</button>
        <button onClick={() => sortBy('email')}>Sort by Email</button>
        <button onClick={() => sortBy('phone')}>Sort by Phone</button>
      </div>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ borderBottom: '2px solid lightgray' }}>
            <th style={{ padding: '10px', textAlign: 'left' }}>Name</th>
            <th style={{ padding: '10px', textAlign: 'left' }}>Email</th>
            <th style={{ padding: '10px', textAlign: 'left' }}>Phone</th>
          </tr>
        </thead>
        <tbody>
          {filteredData.length > 0 ? (
            filteredData.map((user, index) => (
              <tr key={index} style={{ borderBottom: '1px solid lightgray' }}>
                <td style={{ padding: '10px' }}>{highlightText(user.name, searchTerm)}</td>
                <td style={{ padding: '10px' }}>{highlightText(user.email, searchTerm)}</td>
                <td style={{ padding: '10px' }}>{highlightText(user.phone, searchTerm)}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={3}
                style={{
                  textAlign: 'center',
                  padding: '20px',
                  color: 'gray',
                }}
              >
                No results found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

{/*
import { useState, useEffect, ChangeEvent } from 'react';

// Define the type for a user object
interface User {
  name: string;
  email: string;
  phone: string;
}

export default function DynamicSearch() {
  const [data, setData] = useState<User[]>([]); // Store fetched data
  const [filteredData, setFilteredData] = useState<User[]>([]); // Store filtered results
  const [searchTerm, setSearchTerm] = useState<string>(''); // Search input state

  // Fetch data on component mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('https://www.plugflare.com/cpm/formapi2.php');
        const json: User[] = await response.json();
        setData(json);
        setFilteredData(json); // Initially display all data
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, []);

  // Handle search input change
  const handleSearch = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value.toLowerCase();
    setSearchTerm(value);
    // Filter data based on search input
    const results = data.filter((user) =>
      user.name.toLowerCase().includes(value)
    );
    setFilteredData(results);
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Dynamic Search</h1>
      <input
  type="text"
  value={searchTerm}
  onChange={handleSearch}
  placeholder="Search by name..."
  style={{
    marginBottom: '20px',
    padding: '10px',
    width: '300px',
    border: '1px solid lightgray',
    borderRadius: '4px',
    color: '#000', // Ensures text color is black
    backgroundColor: '#fff', // Ensures the background is white
  }}
/>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ borderBottom: '2px solid lightgray' }}>
            <th style={{ padding: '10px', textAlign: 'left' }}>Name</th>
            <th style={{ padding: '10px', textAlign: 'left' }}>Email</th>
            <th style={{ padding: '10px', textAlign: 'left' }}>Phone</th>
          </tr>
        </thead>
        <tbody>
          {filteredData.length > 0 ? (
            filteredData.map((user, index) => (
              <tr key={index} style={{ borderBottom: '1px solid lightgray' }}>
                <td style={{ padding: '10px' }}>{user.name}</td>
                <td style={{ padding: '10px' }}>{user.email}</td>
                <td style={{ padding: '10px' }}>{user.phone}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={3}
                style={{
                  textAlign: 'center',
                  padding: '20px',
                  color: 'gray',
                }}
              >
                No results found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
*/}