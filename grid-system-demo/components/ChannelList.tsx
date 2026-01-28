
import React from 'react';
import { Hash, MessageCircle, Instagram, Facebook, PhoneCall, ChevronDown } from 'lucide-react';

const ChannelList: React.FC = () => {
  return (
    <div className="p-4 flex flex-col space-y-4">
      <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest px-2">Channels</h3>
      <div className="space-y-1">
        {[
          { icon: <Hash className="w-4 h-4" />, label: 'All Channels' },
          { icon: <MessageCircle className="w-4 h-4 text-green-500" />, label: 'WhatsApp' },
          { icon: <Instagram className="w-4 h-4 text-pink-500" />, label: 'Instagram' },
          { icon: <Facebook className="w-4 h-4 text-blue-500" />, label: 'Messenger' },
          { icon: <PhoneCall className="w-4 h-4 text-gray-500" />, label: 'WhatsApp Calls' },
        ].map((item, idx) => (
          <div key={idx} className="flex items-center space-x-3 p-2 hover:bg-gray-100 rounded-lg cursor-pointer group transition-colors">
            <span className="text-gray-400 group-hover:text-gray-600">{item.icon}</span>
            <span className="text-sm font-medium text-gray-700">{item.label}</span>
          </div>
        ))}
      </div>

      <div className="mt-8">
        <div className="flex items-center justify-between px-2 mb-2">
           <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest">All Chats</h3>
           <ChevronDown className="w-4 h-4 text-gray-400" />
        </div>
        <div className="space-y-1">
          {['Active chats', 'Assigned to me', 'Unassigned', 'Last 24 Hours', 'Favorite only'].map((item, idx) => (
             <div key={idx} className="p-2 hover:bg-gray-100 rounded-lg cursor-pointer text-sm text-gray-600 font-medium">
               {item}
             </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ChannelList;
