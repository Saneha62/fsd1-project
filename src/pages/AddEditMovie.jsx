export default function AddEditMovie() {
  return (
    <div className="page owner-page">
      <div className="page-header">
        <div>
          <h2>Add / Edit Movie</h2>
          <p>Use this screen to manage theatre movie listings.</p>
        </div>
      </div>
      <form className="owner-form">
        <label>
          Movie Title
          <input placeholder="Movie title" />
        </label>
        <label>
          Genre
          <input placeholder="Genre" />
        </label>
        <label>
          Duration
          <input placeholder="Duration" />
        </label>
        <label>
          Rating
          <input placeholder="Rating" />
        </label>
        <button className="btn btn-primary">Save Movie</button>
      </form>
    </div>
  );
}
