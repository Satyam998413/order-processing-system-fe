import React from 'react';
import { Layout } from '../components/Layout';
import { FileUpload } from '../components/FileUpload';
import OrdersTable from '../components/OrderTable';

export const DashboardPage = () => {
  return (
    <Layout>
      <div className="container mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Manage and process your orders efficiently
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2">
            <FileUpload />
          </div>

          <div className="card">
            <h2 className="text-xl font-bold mb-4">Quick Stats</h2>
            <div className="space-y-4">
              <div>
                <p className="text-gray-600 dark:text-gray-400 text-sm">System Status</p>
                <p className="text-lg font-semibold text-green-600">Operational</p>
              </div>
              <div>
                <p className="text-gray-600 dark:text-gray-400 text-sm">Total Shards</p>
                <p className="text-lg font-semibold">3</p>
              </div>
              <div>
                <p className="text-gray-600 dark:text-gray-400 text-sm">Max Batch Size</p>
                <p className="text-lg font-semibold">500 records</p>
              </div>
              <div>
                <p className="text-gray-600 dark:text-gray-400 text-sm">Supported Formats</p>
                <p className="text-lg font-semibold">CSV, Excel</p>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <h2 className="text-xl font-bold mb-4">How to Use</h2>
          <ol className="list-decimal list-inside space-y-2 text-gray-700 dark:text-gray-300">
            <li>Prepare your CSV or Excel file with columns: customer_id, order_date, order_amount, status</li>
            <li>Click "Upload Orders" to select your file</li>
            <li>The system will automatically validate and insert orders into appropriate shards</li>
            <li>View the results showing successful and failed records</li>
          </ol>
        </div>
      </div>
      <OrdersTable/>
    </Layout>
  );
};
