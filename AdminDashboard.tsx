import React from 'react';
import { 
  Users, 
  FileText, 
  DollarSign, 
  TrendingUp, 
  Clock,
  CheckCircle,
  XCircle,
  AlertTriangle,
  BarChart3,
  Calendar
} from 'lucide-react';

const AdminDashboard: React.FC = () => {
  const stats = [
    {
      title: 'Total Users',
      value: '1,247',
      change: '+12% from last month',
      icon: Users,
      color: 'blue'
    },
    {
      title: 'Active Proposals',
      value: '89',
      change: '+5 this week',
      icon: FileText,
      color: 'green'
    },
    {
      title: 'Total Funding',
      value: '$2.4M',
      change: '+18% this year',
      icon: DollarSign,
      color: 'purple'
    },
    {
      title: 'Success Rate',
      value: '67%',
      change: '+3% improvement',
      icon: TrendingUp,
      color: 'orange'
    }
  ];

  const proposalsByStatus = [
    { status: 'Submitted', count: 23, color: 'bg-blue-500' },
    { status: 'Under Review', count: 18, color: 'bg-yellow-500' },
    { status: 'Approved', count: 31, color: 'bg-green-500' },
    { status: 'Rejected', count: 12, color: 'bg-red-500' },
    { status: 'Revision Required', count: 8, color: 'bg-orange-500' }
  ];

  const recentActivity = [
    {
      type: 'proposal_submitted',
      message: 'New proposal submitted by Dr. Sarah Johnson',
      time: '2 hours ago',
      icon: FileText,
      color: 'blue'
    },
    {
      type: 'review_completed',
      message: 'Review completed for "AI in Healthcare" proposal',
      time: '4 hours ago',
      icon: CheckCircle,
      color: 'green'
    },
    {
      type: 'funding_approved',
      message: 'Funding approved for "Quantum Computing Research"',
      time: '6 hours ago',
      icon: DollarSign,
      color: 'purple'
    },
    {
      type: 'user_registered',
      message: 'New reviewer registered: Prof. Michael Chen',
      time: '1 day ago',
      icon: Users,
      color: 'blue'
    },
    {
      type: 'deadline_approaching',
      message: 'Review deadline approaching for 3 proposals',
      time: '1 day ago',
      icon: AlertTriangle,
      color: 'orange'
    }
  ];

  const topPerformers = [
    {
      name: 'Dr. Sarah Johnson',
      role: 'Researcher',
      proposals: 8,
      successRate: '87%',
      totalFunding: '$450K'
    },
    {
      name: 'Prof. Michael Chen',
      role: 'Reviewer',
      reviews: 45,
      avgScore: '8.2',
      onTimeRate: '98%'
    },
    {
      name: 'Dr. Emily Rodriguez',
      role: 'Researcher',
      proposals: 6,
      successRate: '83%',
      totalFunding: '$320K'
    }
  ];

  const getStatusColor = (color: string) => {
    const colors = {
      blue: 'bg-blue-500',
      green: 'bg-green-500',
      purple: 'bg-purple-500',
      orange: 'bg-orange-500'
    };
    return colors[color as keyof typeof colors] || 'bg-gray-500';
  };

  const getIconColor = (color: string) => {
    const colors = {
      blue: 'text-blue-600',
      green: 'text-green-600',
      purple: 'text-purple-600',
      orange: 'text-orange-600'
    };
    return colors[color as keyof typeof colors] || 'text-gray-600';
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Administrator Dashboard</h1>
        <p className="text-gray-600">System overview and management tools for the research funding platform.</p>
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Proposals by Status */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Proposals by Status</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {proposalsByStatus.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                    <span className="text-sm text-gray-700">{item.status}</span>
                  </div>
                  <span className="text-sm font-medium text-gray-900">{item.count}</span>
                </div>
              ))}
            </div>
            <div className="mt-6">
              <div className="flex space-x-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                {proposalsByStatus.map((item, index) => (
                  <div
                    key={index}
                    className={item.color}
                    style={{ width: `${(item.count / 92) * 100}%` }}
                  ></div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recentActivity.map((activity, index) => {
                const Icon = activity.icon;
                return (
                  <div key={index} className="flex items-start space-x-3">
                    <div className={`w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center`}>
                      <Icon className={`w-4 h-4 ${getIconColor(activity.color)}`} />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-900">{activity.message}</p>
                      <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Top Performers */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Top Performers</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {topPerformers.map((performer, index) => (
                <div key={index} className="p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-medium text-gray-900">{performer.name}</h3>
                    <span className="text-xs text-gray-500 capitalize">{performer.role}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs text-gray-600">
                    {performer.role === 'Researcher' ? (
                      <>
                        <div>Proposals: {performer.proposals}</div>
                        <div>Success: {performer.successRate}</div>
                        <div className="col-span-2">Funding: {performer.totalFunding}</div>
                      </>
                    ) : (
                      <>
                        <div>Reviews: {performer.reviews}</div>
                        <div>Avg Score: {performer.avgScore}</div>
                        <div className="col-span-2">On-time: {performer.onTimeRate}</div>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* System Health & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">System Health</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="text-sm text-green-900">Database Status</span>
              </div>
              <span className="text-sm font-medium text-green-700">Healthy</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="text-sm text-green-900">API Response Time</span>
              </div>
              <span className="text-sm font-medium text-green-700">142ms</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <AlertTriangle className="w-5 h-5 text-yellow-600" />
                <span className="text-sm text-yellow-900">Storage Usage</span>
              </div>
              <span className="text-sm font-medium text-yellow-700">78%</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center space-x-2 p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
              <Users className="w-5 h-5 text-blue-600" />
              <span className="text-sm font-medium text-blue-900">Manage Users</span>
            </button>
            <button className="flex items-center space-x-2 p-3 bg-green-50 rounded-lg hover:bg-green-100 transition-colors">
              <FileText className="w-5 h-5 text-green-600" />
              <span className="text-sm font-medium text-green-900">View Proposals</span>
            </button>
            <button className="flex items-center space-x-2 p-3 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors">
              <DollarSign className="w-5 h-5 text-purple-600" />
              <span className="text-sm font-medium text-purple-900">Funding</span>
            </button>
            <button className="flex items-center space-x-2 p-3 bg-orange-50 rounded-lg hover:bg-orange-100 transition-colors">
              <BarChart3 className="w-5 h-5 text-orange-600" />
              <span className="text-sm font-medium text-orange-900">Reports</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;