import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Plus, 
  Eye, 
  Edit, 
  Trash2, 
  Calendar,
  DollarSign,
  User,
  FileText
} from 'lucide-react';
import { Proposal, ProposalStatus, ProposalCategory } from '../../types';

const ProposalList: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<ProposalStatus | 'ALL'>('ALL');
  const [categoryFilter, setCategoryFilter] = useState<ProposalCategory | 'ALL'>('ALL');

  // Mock data - replace with actual API call
  const proposals: Proposal[] = [
    {
      id: '1',
      title: 'AI-Powered Medical Diagnosis System',
      description: 'Development of machine learning algorithms for automated medical diagnosis',
      category: ProposalCategory.APPLIED_RESEARCH,
      status: ProposalStatus.UNDER_REVIEW,
      submittedBy: 'Dr. Sarah Johnson',
      submittedAt: '2024-01-15T10:00:00Z',
      requestedAmount: 150000,
      approvedAmount: undefined,
      startDate: '2024-03-01',
      endDate: '2025-02-28',
      documents: [],
      reviews: [],
      budget: [],
      milestones: []
    },
    {
      id: '2',
      title: 'Sustainable Energy Storage Solutions',
      description: 'Research into next-generation battery technologies for renewable energy',
      category: ProposalCategory.BASIC_RESEARCH,
      status: ProposalStatus.APPROVED,
      submittedBy: 'Prof. Michael Chen',
      submittedAt: '2024-01-10T14:30:00Z',
      requestedAmount: 200000,
      approvedAmount: 180000,
      startDate: '2024-02-15',
      endDate: '2025-02-14',
      documents: [],
      reviews: [],
      budget: [],
      milestones: []
    },
    {
      id: '3',
      title: 'Quantum Computing Applications in Cryptography',
      description: 'Exploring quantum algorithms for enhanced cybersecurity applications',
      category: ProposalCategory.DEVELOPMENT,
      status: ProposalStatus.REVISION_REQUIRED,
      submittedBy: 'Dr. Emily Rodriguez',
      submittedAt: '2024-01-05T09:15:00Z',
      requestedAmount: 300000,
      approvedAmount: undefined,
      startDate: '2024-04-01',
      endDate: '2026-03-31',
      documents: [],
      reviews: [],
      budget: [],
      milestones: []
    },
    {
      id: '4',
      title: 'Biodegradable Plastic Alternatives',
      description: 'Development of environmentally friendly plastic alternatives from organic materials',
      category: ProposalCategory.APPLIED_RESEARCH,
      status: ProposalStatus.SUBMITTED,
      submittedBy: 'Dr. James Wilson',
      submittedAt: '2024-01-20T16:45:00Z',
      requestedAmount: 120000,
      approvedAmount: undefined,
      startDate: '2024-03-15',
      endDate: '2025-03-14',
      documents: [],
      reviews: [],
      budget: [],
      milestones: []
    }
  ];

  const getStatusColor = (status: ProposalStatus) => {
    const colors = {
      [ProposalStatus.DRAFT]: 'bg-gray-100 text-gray-800',
      [ProposalStatus.SUBMITTED]: 'bg-blue-100 text-blue-800',
      [ProposalStatus.UNDER_REVIEW]: 'bg-yellow-100 text-yellow-800',
      [ProposalStatus.APPROVED]: 'bg-green-100 text-green-800',
      [ProposalStatus.REJECTED]: 'bg-red-100 text-red-800',
      [ProposalStatus.REVISION_REQUIRED]: 'bg-orange-100 text-orange-800'
    };
    return colors[status];
  };

  const getCategoryColor = (category: ProposalCategory) => {
    const colors = {
      [ProposalCategory.BASIC_RESEARCH]: 'bg-purple-100 text-purple-800',
      [ProposalCategory.APPLIED_RESEARCH]: 'bg-blue-100 text-blue-800',
      [ProposalCategory.DEVELOPMENT]: 'bg-green-100 text-green-800',
      [ProposalCategory.FELLOWSHIP]: 'bg-indigo-100 text-indigo-800',
      [ProposalCategory.EQUIPMENT]: 'bg-gray-100 text-gray-800'
    };
    return colors[category];
  };

  const filteredProposals = proposals.filter(proposal => {
    const matchesSearch = proposal.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         proposal.submittedBy.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'ALL' || proposal.status === statusFilter;
    const matchesCategory = categoryFilter === 'ALL' || proposal.category === categoryFilter;
    
    return matchesSearch && matchesStatus && matchesCategory;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Research Proposals</h1>
          <p className="text-gray-600">Manage and track all research funding proposals</p>
        </div>
        <button className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
          <Plus size={20} />
          <span>New Proposal</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search proposals..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as ProposalStatus | 'ALL')}
            className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="ALL">All Statuses</option>
            <option value={ProposalStatus.DRAFT}>Draft</option>
            <option value={ProposalStatus.SUBMITTED}>Submitted</option>
            <option value={ProposalStatus.UNDER_REVIEW}>Under Review</option>
            <option value={ProposalStatus.APPROVED}>Approved</option>
            <option value={ProposalStatus.REJECTED}>Rejected</option>
            <option value={ProposalStatus.REVISION_REQUIRED}>Revision Required</option>
          </select>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value as ProposalCategory | 'ALL')}
            className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="ALL">All Categories</option>
            <option value={ProposalCategory.BASIC_RESEARCH}>Basic Research</option>
            <option value={ProposalCategory.APPLIED_RESEARCH}>Applied Research</option>
            <option value={ProposalCategory.DEVELOPMENT}>Development</option>
            <option value={ProposalCategory.FELLOWSHIP}>Fellowship</option>
            <option value={ProposalCategory.EQUIPMENT}>Equipment</option>
          </select>

          <button className="flex items-center justify-center space-x-2 px-3 py-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors">
            <Filter size={20} />
            <span>More Filters</span>
          </button>
        </div>
      </div>

      {/* Proposals List */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">
              {filteredProposals.length} Proposals Found
            </h2>
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <span>Sort by:</span>
              <select className="border border-gray-300 rounded px-2 py-1 text-sm">
                <option>Date Submitted</option>
                <option>Title</option>
                <option>Status</option>
                <option>Amount</option>
              </select>
            </div>
          </div>
        </div>

        <div className="divide-y divide-gray-200">
          {filteredProposals.map((proposal) => (
            <div key={proposal.id} className="p-6 hover:bg-gray-50 transition-colors">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-lg font-medium text-gray-900">{proposal.title}</h3>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(proposal.status)}`}>
                      {proposal.status.replace('_', ' ')}
                    </span>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getCategoryColor(proposal.category)}`}>
                      {proposal.category.replace('_', ' ')}
                    </span>
                  </div>
                  
                  <p className="text-gray-600 mb-3 line-clamp-2">{proposal.description}</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <User size={16} />
                      <span>{proposal.submittedBy}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar size={16} />
                      <span>{new Date(proposal.submittedAt).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <DollarSign size={16} />
                      <span>${proposal.requestedAmount.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <FileText size={16} />
                      <span>{proposal.startDate} - {proposal.endDate}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-2 ml-4">
                  <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                    <Eye size={18} />
                  </button>
                  <button className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors">
                    <Edit size={18} />
                  </button>
                  <button className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProposals.length === 0 && (
          <div className="p-12 text-center">
            <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No proposals found</h3>
            <p className="text-gray-600 mb-4">Try adjusting your search criteria or create a new proposal.</p>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
              Create New Proposal
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProposalList;