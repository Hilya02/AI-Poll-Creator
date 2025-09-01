
import React from 'react';
import { Poll } from '../types';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import Button from './Button';

interface PollResultsProps {
  poll: Poll;
  onCreateNew: () => void;
  onBackToVote: () => void;
}

const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff8042', '#0088FE', '#00C49F'];

const PollResults: React.FC<PollResultsProps> = ({ poll, onCreateNew, onBackToVote }) => {
  const totalVotes = poll.votes.reduce((sum, vote) => sum + vote.count, 0);

  const data = poll.votes.map(vote => ({
    name: vote.text,
    votes: vote.count,
    percentage: totalVotes > 0 ? ((vote.count / totalVotes) * 100).toFixed(1) : 0,
  }));

  return (
    <div className="bg-gray-800 p-6 rounded-xl shadow-2xl border border-gray-700">
      <h2 className="text-2xl font-semibold mb-1 text-gray-100">{poll.question}</h2>
      <p className="text-gray-400 mb-6">Results based on {totalVotes} vote(s).</p>

      <div className="w-full h-64 sm:h-80 my-4">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
            <XAxis type="number" hide />
            <YAxis
              type="category"
              dataKey="name"
              stroke="#9ca3af"
              tickLine={false}
              axisLine={false}
              width={120}
              style={{ fontSize: '14px', overflow: 'hidden', textOverflow: 'ellipsis' }}
            />
            <Tooltip
                cursor={{ fill: 'rgba(255, 255, 255, 0.1)' }}
                contentStyle={{ 
                    background: '#374151', 
                    border: '1px solid #4b5563', 
                    borderRadius: '0.5rem' 
                }}
                labelStyle={{ color: '#d1d5db' }}
            />
            <Bar dataKey="votes" barSize={35} radius={[0, 8, 8, 0]}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="space-y-4">
        {data.map((item, index) => (
          <div key={item.name} className="flex justify-between items-center bg-gray-900/50 p-3 rounded-lg">
            <span className="font-medium text-gray-300">{item.name}</span>
            <span className="font-semibold text-white">{item.votes} votes ({item.percentage}%)</span>
          </div>
        ))}
      </div>
      
      <div className="mt-8 flex flex-col sm:flex-row gap-4">
        <Button onClick={onBackToVote} className="w-full sm:w-auto flex-1 bg-gray-600 hover:bg-gray-700">
            Back to Vote
        </Button>
        <Button onClick={onCreateNew} className="w-full sm:w-auto flex-1 bg-purple-600 hover:bg-purple-700">
            Create New Poll
        </Button>
      </div>
    </div>
  );
};

export default PollResults;
