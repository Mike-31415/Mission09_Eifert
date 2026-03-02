import './App.css';
import teams from './CollegeBasketballTeams.json';

function Heading() {
  return (
    <>
      <h1>Welcome to the March Madness Teams Site</h1>
    </>
  );
}

function TeamCard({
  school,
  name,
  city,
  state,
}: {
  school: string;
  name: string;
  city: string;
  state: string;
}) {
  return (
    <div className="team-card">
      <h3>{school}</h3>
      <p>
        <strong>Mascot Name: </strong>
        {name}
      </p>
      <p>
        <strong>Location: </strong>
        {city}, {state}
      </p>
    </div>
  );
}

function TeamList() {
  return (
    <div className="card-container">
      {teams.teams.map((singleTeam) => (
        <TeamCard key={singleTeam.school} {...singleTeam} />
      ))}
    </div>
  );
}

function App() {
  return (
    <>
      <Heading />
      <TeamList />
    </>
  );
}

export default App;
