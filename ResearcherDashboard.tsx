import React from 'react';
import { 
  FileText, 
  Clock, 
  CheckCircle, 
  XCircle, 
  DollarSign, 
  TrendingUp,
  Calendar,
  AlertCircle
} from 'lucide-react';

const ResearcherDashboard: React.FC = () => {
  const stats = [
    {
      title: 'Total Proposals',
      value: '12',
      change: '+2 this month',
      icon: FileText,
      color: 'blue'
    },
    {
      title: 'Approved Proposals',
      value: '8',
      change: '+1 this month',
      icon: CheckCircle,
      color: 'green'
    },
    {
      title: 'Pending Reviews',
      value: '3',
      change: 'Under review',
      icon: Clock,
      color: 'yellow'
    },
    {
      title: 'Total Funding',
      value: '$245,000',
      change: '+$50K this year',
      icon: DollarSign,
      color: 'purple'
    }
  ];

  const recentProposals = [
    {
      id: '1',
      title: 'AI-Powered Medical Diagnosis System',
      status: 'Under Review',
      submittedDate: '2024-01-15',
      requestedAmount: 75000,
      statusColor: 'yellow'
    },
    {
      id: '2',
      title: 'Sustainable Energy Storage Solutions',
      status: 'Approved',
      submittedDate: '2024-01-10',
      requestedAmount: 120000,
      statusColor: 'green'
    },
    {
      id: '3',
      title: 'Machine Learning for Climate Prediction',
      status: 'Revision Required',
      submittedDate: '2024-01-05',
      requestedAmount: 95000,
      statusColor: 'orange'
    }
  ];

  const upcomingDeadlines = [
    {
      title: 'NSF Grant Application',
      date: '2024-02-15',
      daysLeft: 12
    },
    {
      title: 'Research Progress Report',
      date: '2024-02-20',
      daysLeft: 17
    },
    {
      title: 'Budget Review Meeting',
      date: '2024-02-25',
      daysLeft: 22
    }
  ];

  const getStatusColor = (color: string) => {
    const colors = {
      blue: 'bg-blue-500',
      green: 'bg-green-500',
      yellow: 'bg-yellow-500',
      purple: 'bg-purple-500',
      orange: 'bg-orange-500'
    };
    return colors[color as keyof typeof colors] || 'bg-gray-500';
  };

  const getStatusBadgeColor = (color: string) => {
    const colors = {
      green: 'bg-green-100 text-green-800',
      yellow: 'bg-yellow-100 text-yellow-800',
      orange: 'bg-orange-100 text-orange-800'
    };
    return colors[color as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Researcher Dashboard</h1>
        <p className="text-gray-600">Welcome back! Here's an overview of your research activities.</p>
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
        {/* Recent Proposals */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Recent Proposals</h2>
              <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">
                View All
              </button>
            </div>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recentProposals.map((proposal) => (
                <div key={proposal.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex-1">
                    <h3 className="text-sm font-medium text-gray-900">{proposal.title}</h3>
                    <div className="flex items-center space-x-4 mt-2">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusBadgeColor(proposal.statusColor)}`}>
                        {proposal.status}
                      </span>
                      <span className="text-xs text-gray-500">
                        Submitted: {new Date(proposal.submittedDate).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">
                      ${proposal.requestedAmount.toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Upcoming Deadlines */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Upcoming Deadlines</h2>
              <Calendar className="w-5 h-5 text-gray-400" />
            </div>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {upcomingDeadlines.map((deadline, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className={`w-2 h-2 rounded-full ${deadline.daysLeft <= 14 ? 'bg-red-500' : 'bg-green-500'}`}></div>
                    <div>
                      <h3 className="text-sm font-medium text-gray-900">{deadline.title}</h3>
                      <p className="text-xs text-gray-500">
                        Due: {new Date(deadline.date).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`text-sm font-medium ${deadline.daysLeft <= 14 ? 'text-red-600' : 'text-green-600'}`}>
                      {deadline.daysLeft} days left
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="flex items-center space-x-3 p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
            <FileText className="w-6 h-6 text-blue-600" />
            <div className="text-left">
              <p className="text-sm font-medium text-blue-900">New Proposal</p>
              <p className="text-xs text-blue-700">Create a new funding proposal</p>
            </div>
          </button>
          <button className="flex items-center space-x-3 p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors">
            <TrendingUp className="w-6 h-6 text-green-600" />
            <div className="text-left">
              <p className="text-sm font-medium text-green-900">View Reports</p>
              <p className="text-xs text-green-700">Check funding and progress reports</p>
            </div>
          </button>
          <button className="flex items-center space-x-3 p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors">
            <AlertCircle className="w-6 h-6 text-purple-600" />
            <div className="text-left">
              <p className="text-sm font-medium text-purple-900">Update Profile</p>
              <p className="text-xs text-purple-700">Manage your research profile</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResearcherDashboard;