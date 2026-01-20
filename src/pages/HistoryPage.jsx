import History from '../components/History';

const HistoryPage = ({ user }) => {
  return (
    <div className="container mx-auto px-4 py-8">
      <History user={user} />
    </div>
  );
};

export default HistoryPage;

