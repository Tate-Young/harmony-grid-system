
import React from 'react';
import { 
  LayoutGrid, 
  Inbox, 
  MessageCircle, 
  Settings, 
  Users, 
  PieChart, 
  ChevronLeft, 
  ChevronRight 
} from 'lucide-react';

interface SidebarProps {
  isExpanded: boolean;
  onToggle: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isExpanded, onToggle }) => {
  const menuItems = [
    { icon: <Inbox className="w-5 h-5" />, label: 'Team Inbox' },
    { icon: <MessageCircle className="w-5 h-5" />, label: 'All Chats' },
    { icon: <Users className="w-5 h-5" />, label: 'Contacts' },
    { icon: <PieChart className="w-5 h-5" />, label: 'Reports' },
    { icon: <Settings className="w-5 h-5" />, label: 'Settings' },
  ];

  return (
    <div 
      className={`relative bg-white border-r border-gray-200 transition-all duration-300 flex flex-col ${
        isExpanded ? 'w-64' : 'w-20'
      }`}
    >
      <div className="p-4 flex flex-col space-y-4 flex-1">
        {menuItems.map((item, idx) => (
          <div 
            key={idx}
            className="flex items-center space-x-3 p-2 rounded-lg cursor-pointer hover:bg-gray-50 group transition-colors"
          >
            <div className={`text-gray-500 group-hover:text-blue-600 ${!isExpanded && 'mx-auto'}`}>
              {item.icon}
            </div>
            {isExpanded && <span className="text-sm font-medium text-gray-700">{item.label}</span>}
          </div>
        ))}
      </div>

      {/* Toggle Button at the bottom */}
      <div className="p-4 border-t border-gray-100 flex justify-center">
        <button 
          onClick={onToggle}
          className="p-2 hover:bg-gray-100 rounded-full text-gray-400 transition-colors"
        >
          {isExpanded ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
