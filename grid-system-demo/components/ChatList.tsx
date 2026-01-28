
import React from 'react';
import { Search, Filter, MoreHorizontal } from 'lucide-react';

const ChatList: React.FC = () => {
  const chats = [
    { name: 'BaoAnh', msg: 'Ban co khoe khong', time: '05:23 PM', status: 'Solved', date: 'Jan 20th', avatar: 'https://picsum.photos/seed/bao/40/40' },
    { name: '843636009p8 hbsj ...', msg: 'Salam', time: '05:21 PM', status: 'Expired', date: 'Jan 20th', avatar: 'https://picsum.photos/seed/hbsj/40/40' },
    { name: 'Jay Helen', msg: 'hen gap ban ngay mai', time: '12:48 PM', status: 'Expired', date: 'Jan 20th', avatar: 'https://picsum.photos/seed/jay/40/40' },
    { name: 'Vanson chan', msg: 'Lorem Ipsum.docx', time: '11:28 AM', status: 'Expired', date: 'Jan 15th', avatar: 'https://picsum.photos/seed/vanson/40/40' },
    { name: 'yao', msg: 'Nguyen Hoa Lan nay hay dema...', time: '02:31 PM', status: 'Expired', date: 'Jan 14th', avatar: 'https://picsum.photos/seed/yao/40/40' },
  ];

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-gray-100 flex items-center justify-between sticky top-0 bg-white z-10">
        <div className="flex items-center space-x-2">
          <h2 className="text-lg font-bold">All chats</h2>
          <ChevronDown className="w-4 h-4" />
        </div>
        <div className="flex items-center space-x-2">
          <Search className="w-5 h-5 text-gray-400 cursor-pointer" />
          <Filter className="w-5 h-5 text-gray-400 cursor-pointer" />
        </div>
      </div>

      <div className="p-2 flex flex-wrap gap-1 border-b border-gray-100">
        {['All', 'Open', 'Unread', 'Pending'].map((filter, idx) => (
          <button 
            key={idx} 
            className={`px-3 py-1 rounded-full text-xs font-semibold ${
              filter === 'All' ? 'bg-[#00e676] text-white' : 'bg-gray-100 text-gray-600'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto">
        {chats.map((chat, idx) => (
          <div key={idx}>
            {idx === 0 || chats[idx-1].date !== chat.date ? (
               <div className="bg-gray-50 px-4 py-1 text-[10px] font-bold text-gray-400 uppercase tracking-widest border-y border-gray-100">
                  {chat.date}
               </div>
            ) : null}
            <div className={`flex items-start p-4 space-x-3 cursor-pointer hover:bg-gray-50 border-l-4 ${idx === 0 ? 'bg-green-50/30 border-[#00e676]' : 'border-transparent'}`}>
              <img src={chat.avatar} alt="" className="w-10 h-10 rounded-full bg-gray-200" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-gray-900 truncate">{chat.name}</h4>
                  <span className="text-[10px] text-gray-400 font-medium">{chat.time}</span>
                </div>
                <p className="text-xs text-gray-500 truncate mt-0.5">{chat.msg}</p>
                <div className="mt-2 flex items-center space-x-2">
                   <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${
                     chat.status === 'Solved' ? 'bg-blue-100 text-blue-600' : 'bg-orange-100 text-orange-600'
                   }`}>
                     {chat.status}
                   </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Internal Helper
const ChevronDown: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
);

export default ChatList;
