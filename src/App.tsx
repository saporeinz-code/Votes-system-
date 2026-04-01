/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User as UserIcon, 
  Lock, 
  Eye, 
  EyeOff, 
  LogOut, 
  Vote, 
  Users, 
  CheckCircle2, 
  AlertCircle,
  ChevronRight,
  ArrowLeft,
  Info
} from 'lucide-react';
import { CANDIDATES, POSITIONS } from './constants';
import { User, ElectionStatus } from './types';

type View = 'login' | 'dashboard' | 'candidates' | 'vote' | 'success';

export default function App() {
  const [view, setView] = useState<View>('login');
  const [user, setUser] = useState<User | null>(null);
  const [studentId, setStudentId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [electionStatus] = useState<ElectionStatus>('open');
  const [selectedVotes, setSelectedVotes] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setView('dashboard');
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Fake validation for prototype
    if (studentId && password) {
      const newUser: User = {
        studentId,
        name: 'John Doe', // Mock name
        hasVoted: localStorage.getItem(`voted_${studentId}`) === 'true'
      };
      setUser(newUser);
      localStorage.setItem('user', JSON.stringify(newUser));
      setView('dashboard');
      setError('');
    } else {
      setError('Invalid credentials');
    }
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
    setView('login');
    setStudentId('');
    setPassword('');
  };

  const handleVoteSubmit = () => {
    if (Object.keys(selectedVotes).length < POSITIONS.length) {
      alert('Please vote for all positions before submitting.');
      return;
    }

    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      if (user) {
        const updatedUser = { ...user, hasVoted: true };
        setUser(updatedUser);
        localStorage.setItem('user', JSON.stringify(updatedUser));
        localStorage.setItem(`voted_${user.studentId}`, 'true');
      }
      setIsSubmitting(false);
      setView('success');
    }, 1500);
  };

  const renderLogin = () => (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 border border-slate-100"
      >
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 text-blue-600 rounded-full mb-4">
            <UserIcon size={32} />
          </div>
          <h1 className="text-2xl font-bold text-slate-900">Student Voting System</h1>
          <p className="text-slate-500">Sign in to cast your vote</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Student ID</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <UserIcon size={18} />
              </div>
              <input
                type="text"
                required
                placeholder="Enter Student ID"
                className="block w-full pl-10 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Lock size={18} />
              </div>
              <input
                type={showPassword ? "text" : "password"}
                required
                placeholder="Enter Password"
                className="block w-full pl-10 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <div className="flex items-center">
            <input
              id="show-pass"
              type="checkbox"
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-slate-300 rounded"
              checked={showPassword}
              onChange={() => setShowPassword(!showPassword)}
            />
            <label htmlFor="show-pass" className="ml-2 block text-sm text-slate-600">
              Show Password
            </label>
          </div>

          {error && (
            <motion.div 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-2 text-red-500 text-sm bg-red-50 p-3 rounded-lg"
            >
              <AlertCircle size={16} />
              {error}
            </motion.div>
          )}

          <button
            type="submit"
            className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-md transition-all active:scale-[0.98]"
          >
            Login
          </button>
        </form>
      </motion.div>
    </div>
  );

  const renderDashboard = () => (
    <div className="min-h-screen bg-slate-50">
      <nav className="bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center sticky top-0 z-10">
        <h2 className="text-xl font-bold text-blue-600">Voter Dashboard</h2>
        <button 
          onClick={handleLogout}
          className="flex items-center gap-2 text-slate-600 hover:text-red-600 transition-colors font-medium"
        >
          <LogOut size={18} />
          Logout
        </button>
      </nav>

      <main className="max-w-4xl mx-auto p-6 space-y-8">
        <section className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Welcome, {user?.name}!</h1>
          <p className="text-slate-500 mb-6">Student ID: {user?.studentId}</p>
          
          <div className="flex items-center gap-3 mb-8">
            <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${
              electionStatus === 'open' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
            }`}>
              <div className={`w-2 h-2 rounded-full ${electionStatus === 'open' ? 'bg-green-500' : 'bg-red-500'}`} />
              Voting is {electionStatus === 'open' ? 'Open' : 'Closed'}
            </div>
            {user?.hasVoted && (
              <div className="flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-700">
                <CheckCircle2 size={14} />
                Already Voted
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              disabled={user?.hasVoted || electionStatus === 'closed'}
              onClick={() => setView('vote')}
              className={`flex items-center justify-between p-6 rounded-xl border-2 transition-all group ${
                user?.hasVoted || electionStatus === 'closed'
                ? 'bg-slate-50 border-slate-200 opacity-60 cursor-not-allowed'
                : 'bg-blue-50 border-blue-200 hover:border-blue-500 text-blue-700'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-lg ${user?.hasVoted ? 'bg-slate-200' : 'bg-blue-100'}`}>
                  <Vote size={24} />
                </div>
                <div className="text-left">
                  <h3 className="font-bold text-lg">Vote Now</h3>
                  <p className="text-sm opacity-70">Cast your ballot for the 2026 election</p>
                </div>
              </div>
              <ChevronRight className="group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => setView('candidates')}
              className="flex items-center justify-between p-6 rounded-xl border-2 bg-slate-50 border-slate-200 hover:border-slate-400 text-slate-700 transition-all group"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-lg bg-slate-200">
                  <Users size={24} />
                </div>
                <div className="text-left">
                  <h3 className="font-bold text-lg">View Candidates</h3>
                  <p className="text-sm opacity-70">Learn more about the candidates</p>
                </div>
              </div>
              <ChevronRight className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </section>

        {user?.hasVoted && (
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-6 flex items-start gap-4">
            <div className="text-blue-600 mt-1">
              <Info size={20} />
            </div>
            <div>
              <h4 className="font-bold text-blue-900">Thank you for voting!</h4>
              <p className="text-blue-700 text-sm">Your participation helps shape the future of our student body. Results will be announced once the election period ends.</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );

  const renderCandidates = () => (
    <div className="min-h-screen bg-slate-50">
      <nav className="bg-white border-b border-slate-200 px-6 py-4 flex items-center gap-4 sticky top-0 z-10">
        <button 
          onClick={() => setView('dashboard')}
          className="p-2 hover:bg-slate-100 rounded-full transition-colors"
        >
          <ArrowLeft size={20} />
        </button>
        <h2 className="text-xl font-bold text-slate-900">Candidates List</h2>
      </nav>

      <main className="max-w-4xl mx-auto p-6 space-y-12">
        {POSITIONS.map(pos => (
          <section key={pos.id}>
            <h3 className="text-2xl font-bold text-slate-900 mb-6 border-l-4 border-blue-600 pl-4">{pos.title}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {CANDIDATES.filter(c => c.positionId === pos.id).map(candidate => (
                <motion.div 
                  key={candidate.id}
                  whileHover={{ y: -4 }}
                  className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100"
                >
                  <img 
                    src={candidate.photo} 
                    alt={candidate.name}
                    className="w-full h-48 object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="text-xl font-bold text-slate-900">{candidate.name}</h4>
                      <span className="text-xs font-bold uppercase tracking-wider bg-slate-100 text-slate-600 px-2 py-1 rounded">
                        {candidate.party}
                      </span>
                    </div>
                    <p className="text-slate-600 text-sm italic mb-4">"{candidate.platform}"</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        ))}
      </main>
    </div>
  );

  const renderVote = () => (
    <div className="min-h-screen bg-slate-50 pb-24">
      <nav className="bg-white border-b border-slate-200 px-6 py-4 flex items-center gap-4 sticky top-0 z-10 shadow-sm">
        <button 
          onClick={() => setView('dashboard')}
          className="p-2 hover:bg-slate-100 rounded-full transition-colors"
        >
          <ArrowLeft size={20} />
        </button>
        <h2 className="text-xl font-bold text-slate-900">Cast Your Vote</h2>
      </nav>

      <main className="max-w-3xl mx-auto p-6 space-y-12">
        {POSITIONS.map(pos => (
          <section key={pos.id}>
            <h3 className="text-xl font-bold text-slate-800 mb-6 bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex justify-between items-center">
              {pos.title}
              {selectedVotes[pos.id] && (
                <span className="text-xs font-bold text-green-600 flex items-center gap-1">
                  <CheckCircle2 size={14} /> Selected
                </span>
              )}
            </h3>
            <div className="grid grid-cols-1 gap-4">
              {CANDIDATES.filter(c => c.positionId === pos.id).map(candidate => (
                <label 
                  key={candidate.id}
                  className={`relative flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                    selectedVotes[pos.id] === candidate.id
                    ? 'bg-blue-50 border-blue-500 ring-2 ring-blue-200'
                    : 'bg-white border-slate-100 hover:border-slate-300'
                  }`}
                >
                  <input 
                    type="radio" 
                    name={pos.id}
                    className="hidden"
                    onChange={() => setSelectedVotes(prev => ({ ...prev, [pos.id]: candidate.id }))}
                    checked={selectedVotes[pos.id] === candidate.id}
                  />
                  <img 
                    src={candidate.photo} 
                    alt={candidate.name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-sm"
                    referrerPolicy="no-referrer"
                  />
                  <div className="flex-1">
                    <h4 className="font-bold text-slate-900">{candidate.name}</h4>
                    <p className="text-xs text-slate-500">{candidate.party}</p>
                  </div>
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                    selectedVotes[pos.id] === candidate.id
                    ? 'border-blue-500 bg-blue-500'
                    : 'border-slate-300'
                  }`}>
                    {selectedVotes[pos.id] === candidate.id && (
                      <div className="w-2 h-2 bg-white rounded-full" />
                    )}
                  </div>
                </label>
              ))}
            </div>
          </section>
        ))}
      </main>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-4 shadow-lg z-20">
        <div className="max-w-3xl mx-auto flex justify-between items-center">
          <div className="text-sm text-slate-500">
            {Object.keys(selectedVotes).length} of {POSITIONS.length} positions selected
          </div>
          <button
            onClick={handleVoteSubmit}
            disabled={isSubmitting || Object.keys(selectedVotes).length < POSITIONS.length}
            className={`px-8 py-3 rounded-xl font-bold text-white shadow-lg transition-all active:scale-95 ${
              isSubmitting || Object.keys(selectedVotes).length < POSITIONS.length
              ? 'bg-slate-400 cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-700'
            }`}
          >
            {isSubmitting ? 'Submitting...' : 'Submit Final Ballot'}
          </button>
        </div>
      </div>
    </div>
  );

  const renderSuccess = () => (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-10 text-center border border-slate-100"
      >
        <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 text-green-600 rounded-full mb-6">
          <CheckCircle2 size={48} />
        </div>
        <h1 className="text-3xl font-bold text-slate-900 mb-4">Vote Submitted!</h1>
        <p className="text-slate-600 mb-8">
          Your ballot has been successfully recorded. Thank you for participating in the student election.
        </p>
        <button
          onClick={() => setView('dashboard')}
          className="w-full py-4 px-6 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-2xl transition-all shadow-xl active:scale-95"
        >
          Return to Dashboard
        </button>
      </motion.div>
    </div>
  );

  return (
    <div className="font-sans text-slate-900 antialiased">
      <AnimatePresence mode="wait">
        {view === 'login' && renderLogin()}
        {view === 'dashboard' && renderDashboard()}
        {view === 'candidates' && renderCandidates()}
        {view === 'vote' && renderVote()}
        {view === 'success' && renderSuccess()}
      </AnimatePresence>
    </div>
  );
}
