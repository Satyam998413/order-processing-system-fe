import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { uploadOrders, clearError, clearSuccess } from '../store/ordersSlice';
import { FiUpload, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';

export const FileUpload = () => {
  const [file, setFile] = useState(null);
  const dispatch = useDispatch();
  const { loading, error, successMessage, uploadResult } = useSelector(
    (state) => state.orders
  );

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      const validTypes = ['text/csv', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'];
      if (validTypes.includes(selectedFile.type)) {
        setFile(selectedFile);
        dispatch(clearError());
      } else {
        dispatch(clearError());
        alert('Please select a CSV or Excel file');
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (file) {
      dispatch(uploadOrders(file));
      setFile(null);
    }
  };

  return (
    <div className="w-full">
      <form onSubmit={handleSubmit} className="card">
        <h2 className="text-2xl font-bold mb-6">Upload Orders</h2>

        <div className="mb-6">
          <label className="block text-sm font-medium mb-2">
            Select CSV or Excel File
          </label>
          <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6 text-center cursor-pointer hover:border-blue-500 transition">
            <input
              type="file"
              onChange={handleFileChange}
              accept=".csv,.xlsx,.xls"
              className="hidden"
              id="fileInput"
            />
            <label htmlFor="fileInput" className="cursor-pointer">
              <FiUpload className="mx-auto mb-2" size={32} />
              <p className="text-gray-600 dark:text-gray-400">
                {file ? file.name : 'Click to select file or drag and drop'}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">
                CSV or Excel (.xlsx, .xls)
              </p>
            </label>
          </div>
        </div>

        <button
          type="submit"
          disabled={!file || loading}
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition"
        >
          {loading ? 'Uploading...' : 'Upload Orders'}
        </button>
      </form>

      {error && (
        <div className="mt-4 p-4 bg-red-50 dark:bg-red-900 border border-red-200 dark:border-red-700 rounded-lg flex items-start gap-3">
          <FiAlertCircle className="text-red-600 dark:text-red-400 mt-0.5 flex-shrink-0" />
          <div>
            <h3 className="font-semibold text-red-800 dark:text-red-200">Error</h3>
            <p className="text-red-700 dark:text-red-300 text-sm">{error}</p>
          </div>
        </div>
      )}

      {successMessage && uploadResult && (
        <div className="mt-4 p-4 bg-green-50 dark:bg-green-900 border border-green-200 dark:border-green-700 rounded-lg">
          <div className="flex items-start gap-3 mb-3">
            <FiCheckCircle className="text-green-600 dark:text-green-400 mt-0.5" />
            <div>
              <h3 className="font-semibold text-green-800 dark:text-green-200">
                {successMessage}
              </h3>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
            <div className="bg-white dark:bg-gray-800 p-3 rounded">
              <p className="text-gray-600 dark:text-gray-400 text-sm">Total Records</p>
              <p className="text-2xl font-bold text-blue-600">
                {uploadResult.totalRecords}
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 p-3 rounded">
              <p className="text-gray-600 dark:text-gray-400 text-sm">Valid Orders</p>
              <p className="text-2xl font-bold text-green-600">
                {uploadResult.validOrders}
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 p-3 rounded">
              <p className="text-gray-600 dark:text-gray-400 text-sm">Inserted</p>
              <p className="text-2xl font-bold text-blue-600">
                {uploadResult.totalInserted}
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 p-3 rounded">
              <p className="text-gray-600 dark:text-gray-400 text-sm">Invalid</p>
              <p className="text-2xl font-bold text-red-600">
                {uploadResult.invalidOrders}
              </p>
            </div>
          </div>
          {uploadResult.errors && uploadResult.errors.length > 0 && (
            <div className="mt-4">
              <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Errors (first 10):
              </p>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                {uploadResult.errors.map((error, idx) => (
                  <li key={idx}>• {error}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
