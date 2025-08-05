import React from 'react';
import { 
  Home, 
  FileText, 
  Users, 
  DollarSign, 
  BarChart3, 
  Settings, 
  ClipboardList,
  UserCheck,
  Calendar,
  Archive
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { UserRole } from '../../types';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  isOpen: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange, isOpen }) => {
  const { user, hasRole } = useAuth();

  const menuItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: Home,
      roles: [UserRole.RESEARCHER, UserRole.REVIEWER, UserRole.ADMINISTRATOR]
    },
    {
      id: 'proposals',
      label: 'My Proposals',
      icon: FileText,
      roles: [UserRole.RESEARCHER]
    },
    {
      id: 'reviews',
      label: 'Reviews',
      icon: ClipboardList,
      roles: [UserRole.REVIEWER, UserRole.ADMINISTRATOR]
    },
    {
      id: 'all-proposals',
      label: 'All Proposals',
      icon: Archive,
      roles: [UserRole.ADMINISTRATOR]
    },
    {
      id: 'users',
      label: 'User Management',
      icon: Users,
      roles: [UserRole.ADMINISTRATOR]
    },
    {
      id: 'funding',
      label: 'Funding Management',
      icon: DollarSign,
      roles: [UserRole.ADMINISTRATOR]
    },
    {
      id: 'reports',
      label: 'Reports & Analytics',
      icon: BarChart3,
      roles: [UserRole.ADMINISTRATOR, UserRole.REVIEWER]
    },
    {
      id: 'calendar',
      label: 'Calendar',
      icon: Calendar,
      roles: [UserRole.RESEARCHER, UserRole.REVIEWER, UserRole.ADMINISTRATOR]
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: Settings,
      roles: [UserRole.RESEARCHER, UserRole.REVIEWER, UserRole.ADMINISTRATOR]
    }
  ];

  const filteredMenuItems = menuItems.filter(item => 
    item.roles.includes(user?.role as UserRole)
  );

  return (
    <aside className={`
      fixed inset-y-0 left-0 z-30 w-64 bg-white shadow-lg border-r border-gray-200 transform transition-transform duration-300 ease-in-out
      lg:translate-x-0 lg:static lg:inset-0
      ${isOpen ? 'translate-x-0' : '-translate-x-full'}
    `}>
      <div className="flex flex-col h-full">
        <div className="flex items-center justify-center h-16 px-4 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <UserCheck className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-semibold text-gray-900">RFMS</span>
          </div>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          {filteredMenuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`
                  w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors duration-200
                  ${isActive 
                    ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700' 
                    : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                  }
                `}
              >
                <Icon size={20} className={isActive ? 'text-blue-700' : 'text-gray-500'} />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-gray-200">
          <div className="bg-blue-50 rounded-lg p-3">
            <h4 className="text-sm font-medium text-blue-900 mb-1">
              Need Help?
            </h4>
            <p className="text-xs text-blue-700 mb-2">
              Check our documentation and guides
            </p>
            <button className="text-xs text-blue-600 hover:text-blue-800 font-medium">
              View Documentation →
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;