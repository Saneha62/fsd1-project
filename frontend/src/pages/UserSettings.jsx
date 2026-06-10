export default function UserSettings() {
  return (
    <div className="page settings-page">
      <div className="page-header">
        <div>
          <h2>Settings</h2>
          <p>Adjust your account preferences and notification settings.</p>
        </div>
      </div>
      <div className="settings-card">
        <label>
          <span>Email notifications</span>
          <select>
            <option>Email enabled</option>
            <option>Email disabled</option>
          </select>
        </label>
        <label>
          <span>Language</span>
          <select>
            <option>English</option>
            <option>Spanish</option>
            <option>Hindi</option>
          </select>
        </label>
      </div>
    </div>
  );
}
