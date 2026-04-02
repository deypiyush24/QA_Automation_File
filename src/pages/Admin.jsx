import { useState } from 'react';
import './Admin.css';

const INITIAL_USERS = [
  { id: 101, username: 'John', email: 'john@example.com', role: 'User', status: 'Active', orders: 5 },
  { id: 102, username: 'Alice', email: 'alice@example.com', role: 'Admin', status: 'Active', orders: 12 },
  { id: 103, username: 'Bob', email: 'bob@example.com', role: 'User', status: 'Inactive', orders: 2 },
  { id: 104, username: 'Charlie', email: 'charlie@example.com', role: 'User', status: 'Active', orders: 7 },
  { id: 105, username: 'Diana', email: 'diana@example.com', role: 'User', status: 'Active', orders: 1 },
  { id: 106, username: 'Eve', email: 'eve@example.com', role: 'User', status: 'Inactive', orders: 0 },
  { id: 107, username: 'Frank', email: 'frank@example.com', role: 'Editor', status: 'Active', orders: 4 },
  { id: 108, username: 'Grace', email: 'grace@example.com', role: 'User', status: 'Active', orders: 9 },
  { id: 109, username: 'Heidi', email: 'heidi@example.com', role: 'User', status: 'Active', orders: 3 },
  { id: 110, username: 'Ivan', email: 'ivan@example.com', role: 'User', status: 'Inactive', orders: 1 },
  { id: 111, username: 'Judy', email: 'judy@example.com', role: 'User', status: 'Active', orders: 8 },
  { id: 112, username: 'Mallory', email: 'mallory@example.com', role: 'User', status: 'Active', orders: 0 },
];

export default function Admin() {
  const [users, setUsers] = useState(INITIAL_USERS);
  const [sortConfig, setSortConfig] = useState({ key: 'id', direction: 'ascending' });
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 5;

  const sortedUsers = [...users].sort((a, b) => {
    if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === 'ascending' ? -1 : 1;
    if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === 'ascending' ? 1 : -1;
    return 0;
  });

  const indexOfLastRow = currentPage * rowsPerPage;
  const indexOfFirstRow = indexOfLastRow - rowsPerPage;
  const currentRows = sortedUsers.slice(indexOfFirstRow, indexOfLastRow);
  const totalPages = Math.ceil(users.length / rowsPerPage) || 1;

  const requestSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  const handleDelete = (id) => {
    setUsers(users.filter(u => u.id !== id));
    // If we delete the last item on a page, we might need to go back a page
    if (currentRows.length === 1 && currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  return (
    <div className="admin-page">
      <h2>Admin Dashboard</h2>
      
      <div className="table-container glass-panel">
        <table id="users-table">
          <thead>
            <tr>
              <th onClick={() => requestSort('id')} className={sortConfig.key === 'id' ? sortConfig.direction : ''}>ID</th>
              <th onClick={() => requestSort('username')} className={sortConfig.key === 'username' ? sortConfig.direction : ''}>Username</th>
              <th onClick={() => requestSort('email')} className={sortConfig.key === 'email' ? sortConfig.direction : ''}>Email</th>
              <th onClick={() => requestSort('role')} className={sortConfig.key === 'role' ? sortConfig.direction : ''}>Role</th>
              <th onClick={() => requestSort('orders')} className={sortConfig.key === 'orders' ? sortConfig.direction : ''}>Orders</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentRows.map(user => (
              <tr key={user.id} data-row-id={user.id}>
                <td>{user.id}</td>
                <td className="col-username">{user.username}</td>
                <td>{user.email}</td>
                <td><span className={`role-badge ${user.role.toLowerCase()}`}>{user.role}</span></td>
                <td>{user.orders}</td>
                <td className="actions-cell">
                  <button className="btn-edit" onClick={() => alert(`Edit ${user.username}`)}>Edit</button>
                  <button className="btn-delete" onClick={() => handleDelete(user.id)}>Delete</button>
                </td>
              </tr>
            ))}
            {currentRows.length === 0 && (
              <tr><td colSpan="6" style={{textAlign: 'center'}}>No users found.</td></tr>
            )}
          </tbody>
        </table>
        
        {/* Pagination Target */}
        <div className="pagination">
          <button 
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))} 
            disabled={currentPage === 1}
            id="prev-page"
          >
            Previous
          </button>
          <span id="page-info">Page {currentPage} of {totalPages}</span>
          <button 
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))} 
            disabled={currentPage === totalPages || totalPages === 0}
            id="next-page"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
