import React from 'react';

const Loader: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600"></div>
      <p className="mt-4 text-lg text-gray-600 font-semibold">Processing Data...</p>
      <p className="mt-2 text-sm text-gray-500">This should be quick.</p>
    </div>
  );
};

export default Loader;