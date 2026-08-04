import { useParams } from 'react-router-dom';

function MovieDetails() {
  const { id } = useParams();

  return (
    <div style={{ padding: '20px' }}>
      <h1>Movie Details</h1>
      <p>Showing details for Movie ID: {id}</p>
    </div>
  );
}

export default MovieDetails;