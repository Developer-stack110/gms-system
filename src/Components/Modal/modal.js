import React from 'react';
import CancelIcon from '@mui/icons-material/Cancel';

const Model = ({ handleClose, content, header }) => {
  return (
    <div className="w-[600px] h-[300px] bg-white rounded-lg p-5 shadow-lg relative">
      <div className="flex justify-between items-center border-b pb-2">
        <div className="text-xl font-semibold">{header}</div>
        <button onClick={handleClose} className="text-gray-600 hover:text-red-500">
          <CancelIcon />
        </button>
      </div>

      <div className="mt-6">
        {content}
      </div>
    </div>
  );
};

export default Model;
