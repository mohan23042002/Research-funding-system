import React from 'react';
import { 
  ClipboardList, 
  Clock, 
  CheckCircle, 
  AlertTriangle, 
  Star,
  Calendar,
  FileText,
  TrendingUp
} from 'lucide-react';

const ReviewerDashboard: React.FC = () => {
  const stats = [
    {
      title: 'Pending Reviews',
      value: '5',
      change: '2 due this week',
      icon: ClipboardList,
      color: 'orange'
    },
    {
      title: 'Completed Reviews',
      value: '23',
      change: '+3 this month',
      icon: CheckCircle,
      color: 'green'
    },
    {
      title: 'Average Score Given',
      value: '7.8',
      change: 'Out of 10',
      icon: Star,
      color: 'blue'
    },
    {
      title: 'Review Time',
      value: '4.2 days',
      change: 'Average completion',
      icon: Clock,
      color: 'purple'
    }
  ];

  const pendingReviews = [
    {
      id: '1',
      title: 'Quantum Computing Applications in Cryptography',
      submittedBy: 'Dr. Sarah Johnson',
      department: 'Computer Science',
      dueDate: '2024-02-10',
      requestedAmount: 150000,
      priority: 'high',
      daysLeft: 5
    },
    {
      id: '2',
      title: 'Biodegradable Plastic Alternatives Research',
      submittedBy: 'Prof. Michael Chen',
      department: 'Environmental Science',
      dueDate: '2024-02-15',
      requestedAmount: 95000,
      priority: 'medium',
      daysLeft: 10
    },
    {
      id: '3',
      title: 'Neural Networks for Medical Image Analysis',
      submittedBy: 'Dr. Emily Rodriguez',
      department: 'Medical Informatics',
      dueDate: '2024-02-20',
      requestedAmount: 120000,
      priority: 'low',
      daysLeft: 15
    }
  ];

  const recentActivity = [
    {
      type: 'review_completed',
      title: 'Completed review for "AI in Agriculture"',
      time: '2 hours ago',
      score: 8.5
    },
    {
      type: 'review_assigned',
      title: 'New review assignment received',
      time: '1 day ago',
      proposal: 'Quantum Computing Applications'
    },
    {
      type: 'feedback_received',
      title: 'Researcher responded to your feedback',
      time: '3 days ago',
      proposal: 'Sustainable Energy Storage'
    }
  ];

  const getStatusColor = (color: string) => {
    const colors = {
      blue: 'bg-blue-500',
      green: 'bg-green-500',
      orange: 'bg-orange-500',
      purple: 'bg-purple-500'
    };
    return colors[color as keyof typeof colors] || 'bg-gray-500';
  };

  const getPriorityColor = (priority: string) => {
    const colors = {
      high: 'bg-red-100 text-red-800',
      medium: 'bg-yellow-100 text-yellow-800',
      low: 'bg-green-100 text-green-800'
    };
    return colors[priority as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Reviewer Dashboard</h1>
        <p className="text-gray-600">Manage your review assignments and track your review performance.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                  <p className="text-sm text-gray-500 mt-1">{stat.change}</p>
                </div>
                <div className={`w-12 h-12 ${getStatusColor(stat.color)} rounded-lg flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pending Reviews */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Pending Reviews</h2>
              <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">
                View All
              </button>
            </div>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {pendingReviews.map((review) => (
                <div key={review.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="text-sm font-medium text-gray-900 mb-1">{review.title}</h3>
                      <p className="text-xs text-gray-600">
                        By {review.submittedBy} • {review.department}
                      </p>
                    </div>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(review.priority)}`}>
                      {review.priority} priority
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <span className="text-xs text-gray-500">
                        Due: {new Date(review.dueDate).toLocaleDateString()}
                      </span>
                      <span className="text-xs font-medium text-gray-900">
                        ${review.requestedAmount.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className={`text-xs font-medium ${review.daysLeft <= 7 ? 'text-red-600' : 'text-green-600'}`}>
                        {review.daysLeft} days left
                      </span>
                      <button className="text-xs bg-blue-600 text-white px-3 py-1 rounded-md hover:bg-blue-700">
                        Review
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
              <TrendingUp className="w-5 h-5 text-gray-400" />
            </div>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-900">{activity.title}</p>
                    <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                    {activity.score && (
                      <div className="flex items-center space-x-1 mt-1">
                        <Star className="w-3 h-3 text-yellow-500" />
                        <span className="text-xs text-gray-600">Score: {activity.score}/10</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Review Performance */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Review Performance</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <p className="text-2xl font-bold text-gray-900">98%</p>
            <p className="text-sm text-gray-600">On-time completion rate</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Star className="w-8 h-8 text-blue-600" />
            </div>
            <p className="text-2xl font-bold text-gray-900">4.9</p>
            <p className="text-sm text-gray-600">Average reviewer rating</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <FileText className="w-8 h-8 text-purple-600" />
            </div>
            <p className="text-2xl font-bold text-gray-900">156</p>
            <p className="text-sm text-gray-600">Total reviews completed</p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="flex items-center space-x-3 p-4 bg-orange-50 rounded-lg hover:bg-orange-100 transition-colors">
            <ClipboardList className="w-6 h-6 text-orange-600" />
            <div className="text-left">
              <p className="text-sm font-medium text-orange-900">Start Review</p>
              <p className="text-xs text-orange-700">Begin reviewing pending proposals</p>
            </div>
          </button>
          <button className="flex items-center space-x-3 p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
            <Calendar className="w-6 h-6 text-blue-600" />
            <div className="text-left">
              <p className="text-sm font-medium text-blue-900">View Calendar</p>
              <p className="text-xs text-blue-700">Check review deadlines</p>
            </div>
          </button>
          <button className="flex items-center space-x-3 p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors">
            <TrendingUp className="w-6 h-6 text-green-600" />
            <div className="text-left">
              <p className="text-sm font-medium text-green-900">Performance</p>
              <p className="text-xs text-green-700">View detailed review statistics</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReviewerDashboard;