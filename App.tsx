
import React, { useState, useCallback } from 'react';
import { Poll, AppView } from './types';
import Header from './components/Header';
import PollForm from './components/PollForm';
import PollVote from './components/PollVote';
import PollResults from './components/PollResults';

const App: React.FC = () => {
  const [polls, setPolls] = useState<Poll[]>([]);
  const [currentPoll, setCurrentPoll] = useState<Poll | null>(null);
  const [view, setView] = useState<AppView>(AppView.FORM);

  const handleCreatePoll = useCallback((newPoll: Omit<Poll, 'id' | 'votes'>) => {
    const pollWithIdAndVotes: Poll = {
      ...newPoll,
      id: Date.now().toString(),
      votes: newPoll.options.map(option => ({ text: option.text, count: 0 })),
    };
    setPolls(prevPolls => [...prevPolls, pollWithIdAndVotes]);
    setCurrentPoll(pollWithIdAndVotes);
    setView(AppView.VOTE);
  }, []);

  const handleVote = useCallback((pollId: string, optionText: string) => {
    setPolls(prevPolls =>
      prevPolls.map(poll => {
        if (poll.id === pollId) {
          const newVotes = poll.votes.map(vote =>
            vote.text === optionText ? { ...vote, count: vote.count + 1 } : vote
          );
          const updatedPoll = { ...poll, votes: newVotes };
          setCurrentPoll(updatedPoll);
          return updatedPoll;
        }
        return poll;
      })
    );
    setView(AppView.RESULTS);
  }, []);

  const navigateToCreate = useCallback(() => {
    setCurrentPoll(null);
    setView(AppView.FORM);
  }, []);
  
  const navigateToVote = useCallback(() => {
    if (currentPoll) {
      setView(AppView.VOTE);
    }
  }, [currentPoll]);

  const renderView = () => {
    switch (view) {
      case AppView.FORM:
        return <PollForm onCreatePoll={handleCreatePoll} />;
      case AppView.VOTE:
        if (currentPoll) {
          return <PollVote poll={currentPoll} onVote={handleVote} />;
        }
        return null;
      case AppView.RESULTS:
        if (currentPoll) {
          return <PollResults poll={currentPoll} onCreateNew={navigateToCreate} onBackToVote={navigateToVote} />;
        }
        return null;
      default:
        return <PollForm onCreatePoll={handleCreatePoll} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans flex flex-col items-center p-4 sm:p-6 lg:p-8">
       <div className="w-full max-w-2xl mx-auto">
        <Header />
        <main className="mt-8">
            {renderView()}
        </main>
      </div>
    </div>
  );
};

export default App;
