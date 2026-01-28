
import React from 'react';
import { 
  Bell, 
  User, 
  Search, 
  Zap, 
  MessageSquare, 
  Grid 
} from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="h-16 w-full bg-white border-b border-gray-200 flex items-center justify-between px-4 z-20">
      <div className="flex items-center space-x-6">
        <div className="flex items-center space-x-2">
           <div className="w-8 h-8 bg-[#00e676] rounded-lg flex items-center justify-center">
              <MessageSquare className="text-white w-5 h-5" />
           </div>
           <span className="text-2xl font-bold text-gray-900 tracking-tight">wati</span>
        </div>
        
        {/* Mock Top Nav */}
        <nav className="hidden md:flex items-center space-x-6">
          <div className="flex items-center space-x-1 cursor-pointer text-blue-600 border-b-2 border-blue-600 py-4 font-medium">
            <span className="bg-blue-600 rounded-full w-2 h-2"></span>
            <span>Top nav</span>
          </div>
          <div className="text-gray-500 font-medium cursor-pointer hover:text-gray-700">Meta</div>
          <div className="text-gray-500 font-medium cursor-pointer hover:text-gray-700">Analytics</div>
        </nav>
      </div>

      <div className="flex items-center space-x-4">
        <div className="hidden lg:flex flex-col items-end mr-4">
          <span className="text-[10px] text-blue-500 font-bold uppercase tracking-wider">Connected</span>
          <span className="text-sm font-semibold text-green-600">+18507897457</span>
        </div>
        
        <div className="flex items-center space-x-2 bg-gray-100 p-1.5 rounded-full px-3 text-sm font-medium text-gray-600 cursor-pointer">
          <Zap className="w-4 h-4 fill-yellow-400 text-yellow-500" />
          <span>9</span>
        </div>

        <div className="relative cursor-pointer">
          <Bell className="w-6 h-6 text-gray-400 hover:text-gray-600" />
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full border-2 border-white">1</span>
        </div>

        <div className="flex items-center space-x-2 cursor-pointer border-l pl-4 ml-2">
          <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden">
             <User className="text-gray-500" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
