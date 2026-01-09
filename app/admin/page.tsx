'use client';

import { useEffect, useState } from 'react';

interface Feedback {
  id: string;
  rating: number;
  review: string;
  aiResponse: string;
  aiSummary: string;
  recommendedActions: string[];
  timestamp: string;
}

interface Stats {
  total: number;
  byRating: Record<number, number>;
  avgRating: number;
}

export default function AdminDashboard() {
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filterRating, setFilterRating] = useState<number | 'all'>('all');

  const fetchData = async () => {
    try {
      const response = await fetch('/api/admin', {
        cache: 'no-store',
      });
      const data = await response.json();

      if (data.success) {
        setFeedbacks(data.data.feedbacks);
        setStats(data.data.stats);
        setError('');
      } else {
        setError('Failed to load data');
      }
    } catch (err) {
      setError('Network error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    
    // Auto-refresh every 10 seconds
    const interval = setInterval(fetchData, 10000);
    return () => clearInterval(interval);
  }, []);

  const filteredFeedbacks =
    filterRating === 'all'
      ? feedbacks
      : feedbacks.filter((f) => f.rating === filterRating);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-white shadow">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-gray-800">
              Admin Dashboard
            </h1>
            <button
              onClick={fetchData}
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors flex items-center gap-2"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
              Refresh
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <p className="text-red-700">{error}</p>
          </div>
        )}

        {/* Stats Cards */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-sm font-semibold text-gray-500 mb-2">
                Total Feedback
              </h3>
              <p className="text-3xl font-bold text-indigo-600">
                {stats.total}
              </p>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-sm font-semibold text-gray-500 mb-2">
                Average Rating
              </h3>
              <p className="text-3xl font-bold text-indigo-600">
                {stats.avgRating.toFixed(1)} ★
              </p>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-sm font-semibold text-gray-500 mb-2">
                Positive Reviews
              </h3>
              <p className="text-3xl font-bold text-green-600">
                {(stats.byRating[4] || 0) + (stats.byRating[5] || 0)}
              </p>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-sm font-semibold text-gray-500 mb-2">
                Needs Attention
              </h3>
              <p className="text-3xl font-bold text-red-600">
                {(stats.byRating[1] || 0) + (stats.byRating[2] || 0)}
              </p>
            </div>
          </div>
        )}

        {/* Filters */}
        <div className="bg-white rounded-lg shadow p-4 mb-6">
          <div className="flex items-center gap-4">
            <span className="font-semibold text-gray-700">Filter by:</span>
            <div className="flex gap-2">
              <button
                onClick={() => setFilterRating('all')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  filterRating === 'all'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                All
              </button>
              {[5, 4, 3, 2, 1].map((rating) => (
                <button
                  key={rating}
                  onClick={() => setFilterRating(rating)}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    filterRating === rating
                      ? 'bg-indigo-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {rating}★
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Feedbacks List */}
        <div className="space-y-6">
          {filteredFeedbacks.length === 0 ? (
            <div className="bg-white rounded-lg shadow p-12 text-center">
              <p className="text-gray-500 text-lg">
                No feedback available yet
              </p>
            </div>
          ) : (
            filteredFeedbacks.map((feedback) => (
              <div
                key={feedback.id}
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="p-6">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-2xl font-bold text-yellow-500">
                          {'★'.repeat(feedback.rating)}
                        </span>
                        <span className="text-gray-400">
                          {'☆'.repeat(5 - feedback.rating)}
                        </span>
                      </div>
                      <p className="text-sm text-gray-500">
                        {new Date(feedback.timestamp).toLocaleString()}
                      </p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        feedback.rating >= 4
                          ? 'bg-green-100 text-green-800'
                          : feedback.rating === 3
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {feedback.rating >= 4
                        ? 'Positive'
                        : feedback.rating === 3
                        ? 'Neutral'
                        : 'Negative'}
                    </span>
                  </div>

                  {/* Review */}
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-800 mb-2">
                      Customer Review:
                    </h4>
                    <p className="text-gray-700 leading-relaxed">
                      {feedback.review}
                    </p>
                  </div>

                  {/* AI Summary */}
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                    <h4 className="font-semibold text-blue-900 mb-2 flex items-center gap-2">
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                        />
                      </svg>
                      AI Summary:
                    </h4>
                    <p className="text-blue-800">{feedback.aiSummary}</p>
                  </div>

                  {/* Recommended Actions */}
                  <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                    <h4 className="font-semibold text-purple-900 mb-2 flex items-center gap-2">
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                      Recommended Actions:
                    </h4>
                    <ul className="space-y-1">
                      {feedback.recommendedActions.map((action, idx) => (
                        <li
                          key={idx}
                          className="text-purple-800 flex items-start gap-2"
                        >
                          <span className="text-purple-600 mt-1">•</span>
                          <span>{action}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
