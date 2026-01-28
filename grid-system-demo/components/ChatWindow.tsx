
import React from 'react';
import { Users, MoreVertical, Layout, Globe, Star } from 'lucide-react';

const ChatWindow: React.FC = () => {
  return (
    <div className="flex flex-col h-full bg-[#f4f7f9]">
      {/* Chat Header */}
      <div className="bg-white p-4 border-b border-gray-200 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center relative">
            <Users className="w-5 h-5 text-gray-500" />
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[8px] w-4 h-4 rounded-full flex items-center justify-center border-2 border-white">1</span>
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-bold text-blue-600 uppercase tracking-wide">Top nav</span>
          </div>
        </div>
        <div className="flex items-center space-x-3 text-gray-400">
           <MoreVertical className="w-5 h-5 cursor-pointer" />
           <Layout className="w-5 h-5 cursor-pointer" />
        </div>
      </div>

      {/* Sub-Header Tabs */}
      <div className="bg-white px-4 flex items-center border-b border-gray-200 text-sm font-medium">
        <div className="py-3 px-2 border-b-2 border-green-500 text-green-600 cursor-pointer">Messages</div>
        <div className="py-3 px-4 text-gray-500 hover:text-gray-700 cursor-pointer flex items-center space-x-1">
           <span>Conversation Summary</span>
           <span className="text-[10px] bg-red-500 text-white px-1.5 rounded uppercase font-bold">New</span>
        </div>
      </div>

      {/* Message Area */}
      <div className="flex-1 p-6 overflow-y-auto space-y-6">
        <div className="flex justify-center">
           <div className="bg-blue-50 border border-blue-100 text-blue-600 text-xs px-4 py-2 rounded-full flex items-center space-x-2">
              <Globe className="w-3 h-3" />
              <span>Two-way AI Translation is disabled</span>
              <span className="cursor-pointer text-blue-800 font-bold">›</span>
           </div>
        </div>

        {/* Mock Chat History */}
        <div className="flex flex-col space-y-4">
          <div className="flex justify-start">
            <div className="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm max-w-xs border border-gray-100">
               <p className="text-sm">nihaoma</p>
               <span className="text-[10px] text-gray-400 block mt-1">5:22 PM</span>
            </div>
          </div>

          <div className="flex justify-start">
            <div className="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm max-w-xs border border-gray-100">
               <p className="text-sm font-medium">你好吗</p>
               <span className="text-[10px] text-gray-400 block mt-1">5:22 PM</span>
            </div>
          </div>

          <div className="flex justify-end items-end space-x-2">
             <div className="flex flex-col items-end">
                <span className="text-[10px] font-bold text-gray-700 mb-1">Nguyen Hoa</span>
                <div className="bg-blue-600 text-white p-3 rounded-2xl rounded-tr-none shadow-sm max-w-xs">
                   <p className="text-sm">Weather is so nice</p>
                   <div className="flex items-center justify-end space-x-1 mt-1">
                      <span className="text-[9px] opacity-70">5:10 PM</span>
                      <svg className="w-3 h-3 opacity-70" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"></path></svg>
                   </div>
                </div>
                <span className="text-[10px] text-blue-600 mt-1 cursor-pointer">Sent in Vietnamese View translation</span>
             </div>
          </div>

          <div className="flex justify-center mt-10">
             <div className="bg-gray-200 h-[1px] w-full max-w-[100px] my-auto"></div>
             <span className="px-4 text-[10px] text-gray-400 font-bold uppercase tracking-widest">20/01/2026</span>
             <div className="bg-gray-200 h-[1px] w-full max-w-[100px] my-auto"></div>
          </div>

          {/* Resolved Alert */}
          <div className="bg-white border-2 border-orange-100 p-6 rounded-xl shadow-sm mt-8">
             <h4 className="text-lg font-bold text-gray-900">This chat is resolved and expired</h4>
             <p className="text-sm text-gray-500 mt-2">Chats are marked as expired 7 days after the last received customer message.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatWindow;
