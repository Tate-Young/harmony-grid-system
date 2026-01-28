
import React from 'react';
import ChatList from './ChatList';
import ChannelList from './ChannelList';
import ChatWindow from './ChatWindow';
import ContactInfo from './ContactInfo';

/**
 * Breakpoint Grid Configuration (12 columns total):
 * 
 * - sm (640px): Only ChatWindow (12 cols)
 * - md (768px): ChatList (5 cols), ChatWindow (7 cols)
 * - lg (1024px): ChatList (4 cols), ChatWindow (5 cols), ContactInfo (3 cols)
 * - xl (1280px): ChannelList (2 cols), ChatList (3 cols), ChatWindow (4 cols), ContactInfo (3 cols)
 * - 2xl+ (1536px+): Same as xl but more whitespace / wider columns
 */

const MainContent: React.FC = () => {
  return (
    <div className="grid grid-cols-12 h-full min-w-[1200px]">
      {/* 
        Column 1: Channels (Wati Leftmost Red Box)
        Hidden on small/medium screens
      */}
      <div className="hidden xl:block xl:col-span-2 border-r border-gray-200 bg-[#fbfbfb]">
        <ChannelList />
      </div>

      {/* 
        Column 2: All Chats / Conversations List
      */}
      <div className="col-span-12 md:col-span-5 lg:col-span-4 xl:col-span-3 border-r border-gray-200 bg-white overflow-y-auto">
        <ChatList />
      </div>

      {/* 
        Column 3: Message / Chat Window
      */}
      <div className="hidden md:block md:col-span-7 lg:col-span-5 xl:col-span-4 bg-white overflow-hidden flex flex-col">
        <ChatWindow />
      </div>

      {/* 
        Column 4: Profile / Details (Right Panel)
      */}
      <div className="hidden lg:block lg:col-span-3 xl:col-span-3 bg-white overflow-y-auto">
        <ContactInfo />
      </div>
    </div>
  );
};

export default MainContent;
