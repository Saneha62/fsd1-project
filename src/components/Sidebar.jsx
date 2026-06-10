import { Link } from 'react-router-dom';

export default function Sidebar({ role }) {
  const items = [
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/movies', label: 'Movies' },
    { to: '/profile', label: 'Profile' },
    { to: '/settings', label: 'Settings' },
    { to: '/history', label: 'History' },
  ];

  const ownerItems = [
    { to: '/owner/dashboard', label: 'Owner Dashboard' },
    { to: '/owner/add-movie', label: 'Add/Edit Movie' },
    { to: '/owner/manage-shows', label: 'Manage Shows' },
    { to: '/owner/bookings', label: 'View Bookings' },
    { to: '/owner/screen-management', label: 'Screen Management' },
    { to: '/owner/seat-layout', label: 'Seat Layout' },
  ];

  const adminItems = [
    { to: '/admin/dashboard', label: 'Admin Dashboard' },
    { to: '/admin/users', label: 'Manage Users' },
    { to: '/admin/theatres', label: 'Manage Theatres' },
    { to: '/admin/requests', label: 'Approve Requests' },
    { to: '/admin/reports', label: 'Reports' },
  ];

  const navItems = role === 'owner' ? ownerItems : role === 'admin' ? adminItems : items;

  return (
    <aside className="sidebar">
      <ul>
        {navItems.map((item) => (
          <li key={item.to}>
            <Link to={item.to}>{item.label}</Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
