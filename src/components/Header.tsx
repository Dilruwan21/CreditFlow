// // components/Header.tsx
// import React from 'react';
// import { Search, HelpCircle, Bell } from 'lucide-react';

// export const Header: React.FC = () => {
//   return (
//     <header className="bg-white border-b border-gray-200 px-6 py-4">
//       <div className="flex justify-between items-center">
//         <h1 className="text-xl font-semibold">DemoApp</h1>
//         <div className="flex items-center space-x-4">
//           <div className="relative">
//             <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
//             <input
//               type="text"
//               placeholder="Search..."
//               className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//             />
//           </div>
//           <button className="p-2 rounded-full hover:bg-gray-100">
//             <HelpCircle className="h-5 w-5 text-gray-600" />
//           </button>
//           <button className="p-2 rounded-full hover:bg-gray-100">
//             <Bell className="h-5 w-5 text-gray-600" />
//           </button>
//         </div>
//       </div>
//     </header>
//   );
// };



// components/Header.tsx
import React, { useState } from 'react';
import { Search, HelpCircle, Bell } from 'lucide-react';

export const Header: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    // You can add search functionality here
    console.log('Searching for:', e.target.value);
  };

  const handleHelpClick = () => {
    alert('Help center will be available soon!');
  };

  const handleNotificationClick = () => {
    alert('You have no new notifications');
  };

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-semibold">DemoApp</h1>
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search borrowers..."
              value={searchQuery}
              onChange={handleSearch}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button 
            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
            onClick={handleHelpClick}
          >
            <HelpCircle className="h-5 w-5 text-gray-600" />
          </button>
          <button 
            className="p-2 rounded-full hover:bg-gray-100 transition-colors relative"
            onClick={handleNotificationClick}
          >
            <Bell className="h-5 w-5 text-gray-600" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
        </div>
      </div>
    </header>
  );
};