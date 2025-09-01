
import React, { useState } from 'react';
import { Poll } from '../types';

interface PollVoteProps {
  poll: Poll;
  onVote: (pollId: string, optionText: string) => void;
}

const PollVote: React.FC<PollVoteProps> = ({ poll, onVote }) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const handleVote = () => {
    if (selectedOption) {
      onVote(poll.id, selectedOption);
    }
  };

  return (
    <div className="bg-gray-800 p-6 rounded-xl shadow-2xl border border-gray-700">
      <h2 className="text-2xl font-semibold mb-1 text-gray-100">{poll.question}</h2>
      <p className="text-gray-400 mb-6">Select an option below to cast your vote.</p>
      <div className="space-y-3">
        {poll.options.map(option => (
          <button
            key={option.id}
            onClick={() => setSelectedOption(option.text)}
            className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-200 ease-in-out
              ${selectedOption === option.text
                ? 'bg-purple-600 border-purple-400 shadow-lg'
                : 'bg-gray-700 border-gray-600 hover:bg-gray-600/50 hover:border-gray-500'
              }`}
          >
            {option.text}
          </button>
        ))}
      </div>
      <button
        onClick={handleVote}
        disabled={!selectedOption}
        className="w-full mt-6 py-3 px-4 rounded-lg font-semibold text-white transition-colors bg-pink-600 hover:bg-pink-700 disabled:bg-gray-600 disabled:cursor-not-allowed"
      >
        Submit Vote
      </button>
    </div>
  );
};

export default PollVote;
