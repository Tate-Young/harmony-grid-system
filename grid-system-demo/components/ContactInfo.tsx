import React from 'react';
// Added MessageCircle to the lucide-react import list
import { 
  ChevronUp, 
  ChevronDown, 
  Edit2, 
  PlusCircle, 
  FileText, 
  ShoppingBag, 
  Tag, 
  Award,
  Circle,
  MessageCircle
} from 'lucide-react';

const ContactInfo: React.FC = () => {
  return (
    <div className="flex flex-col h-full bg-white text-sm">
      <div className="p-4 border-b border-gray-100 flex items-center space-x-4">
        <img src="https://picsum.photos/seed/bao/60/60" alt="Avatar" className="w-12 h-12 rounded-full ring-2 ring-gray-100" />
        <div className="flex flex-col">
          <h3 className="font-bold text-gray-900 text-lg">BaoAnh</h3>
          <span className="text-xs text-gray-400 font-medium">#18507897457</span>
        </div>
      </div>

      <div className="p-4 overflow-y-auto space-y-2">
        {/* Contact Info Section */}
        <div className="border border-gray-100 rounded-lg overflow-hidden mb-4 shadow-sm">
          <div className="bg-gray-50 px-4 py-3 flex items-center justify-between border-b border-gray-100 cursor-pointer">
            <div className="flex items-center space-x-2">
              <Circle className="w-4 h-4 fill-gray-300 text-gray-300" />
              <span className="font-bold text-xs uppercase tracking-widest text-gray-600">Contact Info</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-400">
               <Edit2 className="w-3.5 h-3.5" />
               <ChevronUp className="w-4 h-4" />
            </div>
          </div>
          <div className="p-4 space-y-4">
            <div className="flex justify-between items-start">
              <span className="text-gray-400 text-xs">Phone Number</span>
              <span className="text-blue-500 font-bold text-xs">+ Add</span>
            </div>
            <div className="flex justify-between items-start">
              <span className="text-gray-400 text-xs">User Name</span>
              <span className="font-bold text-xs text-gray-700">jayhelen9</span>
            </div>
            <div className="flex items-center space-x-2 pt-2 border-t border-dashed border-gray-100">
               <Award className="w-4 h-4 text-blue-600" />
               <span className="text-xs font-medium text-gray-700">CX Score</span>
               <span className="text-[10px] bg-red-500 text-white px-1.5 rounded uppercase font-bold">New</span>
            </div>
          </div>
        </div>

        {/* Sales Attributes Section */}
        <div className="border border-gray-100 rounded-lg p-3 flex items-center justify-between bg-white hover:bg-gray-50 cursor-pointer">
           <div className="flex items-center space-x-2">
             <ShoppingBag className="w-4 h-4 text-gray-400" />
             <span className="font-bold text-xs uppercase tracking-widest text-gray-600">Sales Attributes</span>
           </div>
           <ChevronDown className="w-4 h-4 text-gray-400" />
        </div>

        {/* Tags Section */}
        <div className="border border-gray-100 rounded-lg overflow-hidden bg-white">
          <div className="bg-gray-50 px-4 py-3 flex items-center justify-between border-b border-gray-100">
             <div className="flex items-center space-x-2">
                <Tag className="w-4 h-4 text-gray-400" />
                <span className="font-bold text-xs uppercase tracking-widest text-gray-600">Tags</span>
             </div>
             <ChevronUp className="w-4 h-4 text-gray-400" />
          </div>
          <div className="p-4">
             <input 
               type="text" 
               placeholder="Add a tag..." 
               className="w-full border border-gray-200 rounded p-2 text-xs focus:ring-1 focus:ring-green-400 outline-none"
             />
          </div>
        </div>

        {/* Notes Section */}
        <div className="border border-gray-100 rounded-lg overflow-hidden bg-white">
          <div className="bg-gray-50 px-4 py-3 flex items-center justify-between border-b border-gray-100">
             <div className="flex items-center space-x-2">
                <FileText className="w-4 h-4 text-gray-400" />
                <span className="font-bold text-xs uppercase tracking-widest text-gray-600">Notes</span>
             </div>
             <div className="flex items-center space-x-1 text-green-600 font-bold cursor-pointer">
                <PlusCircle className="w-4 h-4" />
                <span className="text-xs">Add</span>
             </div>
          </div>
          <div className="p-4">
             <p className="text-xs text-gray-500 italic leading-relaxed">
               Notes help you to keep track of your conversation with your team
             </p>
             <div className="mt-4 h-32 bg-gray-50 border border-dashed border-gray-200 rounded flex items-center justify-center text-gray-300">
               {/* Empty Note Area */}
             </div>
          </div>
        </div>
      </div>
      
      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 flex flex-col space-y-4">
         <div className="w-14 h-14 bg-[#00e676] rounded-full shadow-lg flex items-center justify-center cursor-pointer hover:bg-green-600 transition-colors">
            <ShoppingBag className="text-white w-6 h-6" />
         </div>
         <div className="w-14 h-14 bg-white border border-gray-200 rounded-full shadow-lg flex items-center justify-center cursor-pointer hover:bg-gray-50 transition-colors">
            <MessageCircle className="text-green-500 w-6 h-6" />
         </div>
      </div>
    </div>
  );
};

export default ContactInfo;