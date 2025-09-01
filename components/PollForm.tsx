
import React, { useState } from 'react';
import { Option, Poll } from '../types';
import Button from './Button';
import Input from './Input';
import { generatePollIdea } from '../services/geminiService';
import { SparklesIcon } from './icons/SparklesIcon';

interface PollFormProps {
  onCreatePoll: (poll: Omit<Poll, 'id' | 'votes'>) => void;
}

const PollForm: React.FC<PollFormProps> = ({ onCreatePoll }) => {
  const [question, setQuestion] = useState('');
  const [options, setOptions] = useState<Option[]>([
    { id: 1, text: '' },
    { id: 2, text: '' },
  ]);
  const [nextId, setNextId] = useState(3);
  const [errors, setErrors] = useState<{ question?: string; options?: string }>({});
  const [aiTopic, setAiTopic] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleAddOption = () => {
    if (options.length < 5) {
      setOptions([...options, { id: nextId, text: '' }]);
      setNextId(nextId + 1);
    }
  };

  const handleOptionChange = (id: number, text: string) => {
    setOptions(options.map(option => (option.id === id ? { ...option, text } : option)));
  };

  const handleRemoveOption = (id: number) => {
    if (options.length > 2) {
      setOptions(options.filter(option => option.id !== id));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: { question?: string; options?: string } = {};
    if (!question.trim()) {
      newErrors.question = 'Poll question cannot be empty.';
    }
    const filledOptions = options.filter(opt => opt.text.trim() !== '');
    if (filledOptions.length < 2) {
      newErrors.options = 'Please provide at least two non-empty options.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onCreatePoll({
        question,
        options: options.filter(opt => opt.text.trim() !== ''),
      });
    }
  };

  const handleGenerateIdea = async () => {
    setIsGenerating(true);
    setErrors({});
    try {
      const result = await generatePollIdea(aiTopic);
      setQuestion(result.question);
      setOptions(result.options.map((opt, index) => ({ id: index + 1, text: opt })));
      setNextId(result.options.length + 1);
    } catch (error) {
      setErrors({ question: error instanceof Error ? error.message : 'An unknown error occurred.' });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="bg-gray-800 p-6 rounded-xl shadow-2xl border border-gray-700">
      <h2 className="text-2xl font-semibold mb-6 text-center text-white">Create a New Poll</h2>
      
      {/* AI Generation Section */}
      <div className="mb-6 p-4 bg-gray-900/50 rounded-lg border border-purple-500/30">
        <label htmlFor="ai-topic" className="block text-sm font-medium text-gray-300 mb-2">
          Need an idea? Describe a topic and let AI help.
        </label>
        <div className="flex flex-col sm:flex-row gap-2">
          <Input
            id="ai-topic"
            type="text"
            value={aiTopic}
            onChange={(e) => setAiTopic(e.target.value)}
            placeholder="e.g., 'favorite movie genres'"
            className="flex-grow"
            disabled={isGenerating}
          />
          <Button onClick={handleGenerateIdea} disabled={isGenerating} className="w-full sm:w-auto bg-purple-600 hover:bg-purple-700">
            <SparklesIcon />
            {isGenerating ? 'Generating...' : 'Suggest Idea'}
          </Button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="question" className="block text-lg font-medium text-gray-300">
            Poll Question
          </label>
          <Input
            id="question"
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="What's your favorite programming language?"
            className={`mt-2 ${errors.question ? 'border-red-500' : 'border-gray-600'}`}
          />
          {errors.question && <p className="mt-2 text-sm text-red-400">{errors.question}</p>}
        </div>

        <div>
          <label className="block text-lg font-medium text-gray-300">
            Options
          </label>
          {errors.options && <p className="mt-1 text-sm text-red-400">{errors.options}</p>}
          <div className="mt-2 space-y-3">
            {options.map((option, index) => (
              <div key={option.id} className="flex items-center gap-2">
                <Input
                  type="text"
                  value={option.text}
                  onChange={(e) => handleOptionChange(option.id, e.target.value)}
                  placeholder={`Option ${index + 1}`}
                  className="flex-grow"
                />
                <button
                  type="button"
                  onClick={() => handleRemoveOption(option.id)}
                  className={`px-3 py-2 text-sm rounded-md transition-colors ${options.length > 2 ? 'bg-red-800/50 hover:bg-red-700/70 text-red-200' : 'bg-gray-700 text-gray-500 cursor-not-allowed'}`}
                  disabled={options.length <= 2}
                >
                  &times;
                </button>
              </div>
            ))}
          </div>
          {options.length < 5 && (
            <button type="button" onClick={handleAddOption} className="mt-3 text-sm text-purple-400 hover:text-purple-300 font-medium">
              + Add Option
            </button>
          )}
        </div>

        <Button type="submit" className="w-full bg-pink-600 hover:bg-pink-700">
          Create Poll
        </Button>
      </form>
    </div>
  );
};

export default PollForm;
