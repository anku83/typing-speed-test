import Leaderboard from '../components/Leaderboard';

const LeaderboardPage = ({ user }) => {
  return (
    <div className="container mx-auto px-4 py-8">
      <Leaderboard user={user} />
    </div>
  );
};

export default LeaderboardPage;

