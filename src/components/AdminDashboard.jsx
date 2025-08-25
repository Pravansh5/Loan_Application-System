import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  FileText, 
  DollarSign, 
  TrendingUp,
  CheckCircle,
  Clock,
  XCircle,
  AlertTriangle,
  Eye,
  Filter,
  Search
} from 'lucide-react';

const AdminDashboard = () => {
  const [applications] = useState([]);

  const getStatusConfig = (status) => {
    switch (status) {
      case 'approved':
        return { label: 'Approved', color: 'text-green-700', bgColor: 'bg-green-100', icon: CheckCircle };
      case 'pending_review':
        return { label: 'Pending Review', color: 'text-yellow-700', bgColor: 'bg-yellow-100', icon: Clock };
      case 'under_review':
        return { label: 'Under Review', color: 'text-blue-700', bgColor: 'bg-blue-100', icon: Eye };
      case 'pending_documents':
        return { label: 'Pending Documents', color: 'text-orange-700', bgColor: 'bg-orange-100', icon: AlertTriangle };
      case 'rejected':
        return { label: 'Rejected', color: 'text-red-700', bgColor: 'bg-red-100', icon: XCircle };
      default:
        return { label: 'Unknown', color: 'text-gray-700', bgColor: 'bg-gray-100', icon: Clock };
    }
  };

  const getRiskLevelConfig = (level) => {
    switch (level) {
      case 'low':
        return { label: 'Low Risk', color: 'text-green-600', bgColor: 'bg-green-100' };
      case 'medium':
        return { label: 'Medium Risk', color: 'text-yellow-600', bgColor: 'bg-yellow-100' };
      case 'high':
        return { label: 'High Risk', color: 'text-red-600', bgColor: 'bg-red-100' };
      default:
        return { label: 'Unknown', color: 'text-gray-600', bgColor: 'bg-gray-100' };
    }
  };

  const handleStatusUpdate = (applicationId, newStatus) => {
    console.log(`Updating application ${applicationId} to ${newStatus}`);
  };

  const statCards = [
    {
      title: 'Total Applications',
      value: stats.totalApplications,
      icon: FileText,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      change: '+12%'
    },
    {
      title: 'Pending Review',
      value: stats.pendingReview,
      icon: Clock,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100',
      change: '+5%'
    },
    {
      title: 'Approved This Month',
      value: stats.approved,
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      change: '+18%'
    },
    {
      title: 'Total Loan Amount',
      value: `$${(stats.totalLoanAmount / 1000000).toFixed(1)}M`,
      icon: DollarSign,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
      change: '+25%'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-600 mt-1">Monitor and manage loan applications</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-2">{stat.value}</p>
                  <p className="text-sm text-green-600 mt-1">{stat.change} from last month</p>
                </div>
                <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Applications */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">Recent Applications</h2>
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search applications..."
                      className="pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <button className="flex items-center px-3 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
                    <Filter className="w-4 h-4 mr-1" />
                    Filter
                  </button>
                </div>
              </div>
            </div>

            <div className="divide-y divide-gray-200">
              {applications.map((application, index) => {
                const statusConfig = getStatusConfig(application.status);
                const riskConfig = getRiskLevelConfig(application.riskLevel);
                const StatusIcon = statusConfig.icon;

                return (
                  <motion.div
                    key={application.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="p-6 hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-lg font-semibold text-gray-900">
                            {application.applicantName}
                          </h3>
                          <div className="flex items-center space-x-2">
                            <div className={`px-2 py-1 rounded-full text-xs font-medium ${riskConfig.bgColor} ${riskConfig.color}`}>
                              {riskConfig.label}
                            </div>
                            <div className={`px-3 py-1 rounded-full flex items-center ${statusConfig.bgColor}`}>
                              <StatusIcon className={`w-4 h-4 mr-1 ${statusConfig.color}`} />
                              <span className={`text-sm font-medium ${statusConfig.color}`}>
                                {statusConfig.label}
                              </span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600">
                          <div>
                            <p className="font-medium">Loan Type</p>
                            <p>{application.loanType}</p>
                          </div>
                          <div>
                            <p className="font-medium">Amount</p>
                            <p className="font-semibold text-gray-900">${application.amount.toLocaleString()}</p>
                          </div>
                          <div>
                            <p className="font-medium">Credit Score</p>
                            <p className={`font-semibold ${
                              application.creditScore >= 700 ? 'text-green-600' :
                              application.creditScore >= 650 ? 'text-yellow-600' : 'text-red-600'
                            }`}>
                              {application.creditScore}
                            </p>
                          </div>
                          <div>
                            <p className="font-medium">Submitted</p>
                            <p>{new Date(application.submittedDate).toLocaleDateString()}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      <div className="text-sm text-gray-600">
                        <span className="font-medium">Email:</span> {application.email}
                      </div>
                      <div className="flex items-center space-x-2">
                        <button className="px-3 py-1 text-blue-600 hover:bg-blue-50 rounded-lg text-sm transition-colors">
                          View Details
                        </button>
                        {application.status === 'pending_review' && (
                          <>
                            <button 
                              onClick={() => handleStatusUpdate(application.id, 'approved')}
                              className="px-3 py-1 bg-green-600 text-white hover:bg-green-700 rounded-lg text-sm transition-colors"
                            >
                              Approve
                            </button>
                            <button 
                              onClick={() => handleStatusUpdate(application.id, 'rejected')}
                              className="px-3 py-1 bg-red-600 text-white hover:bg-red-700 rounded-lg text-sm transition-colors"
                            >
                              Reject
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Quick Stats & Actions */}
        <div className="space-y-6">
          {/* Processing Time */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white p-6 rounded-xl shadow-sm"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Performance</h3>
              <TrendingUp className="w-5 h-5 text-green-500" />
            </div>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Avg. Processing Time</span>
                  <span className="font-medium">{stats.avgProcessingTime}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: '75%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Approval Rate</span>
                  <span className="font-medium">72%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{ width: '72%' }} />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Priority Applications */}
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Priority Applications</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg border border-red-200">
              <div>
                <p className="text-sm font-medium text-gray-900">High-Value Application</p>
                <p className="text-xs text-gray-600">$75,000 Business Loan</p>
              </div>
              <span className="text-xs font-medium text-red-700">URGENT</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg border border-yellow-200">
              <div>
                <p className="text-sm font-medium text-gray-900">Document Review</p>
                <p className="text-xs text-gray-600">Missing bank statements</p>
              </div>
              <span className="text-xs font-medium text-yellow-700">PENDING</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200">
              <div>
                <p className="text-sm font-medium text-gray-900">Credit Check</p>
                <p className="text-xs text-gray-600">Awaiting verification</p>
              </div>
              <span className="text-xs font-medium text-blue-700">REVIEW</span>
            </div>
          </div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white p-6 rounded-xl shadow-sm"
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <button className="w-full text-left px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
                Generate Monthly Report
              </button>
              <button className="w-full text-left px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
                Export Applications Data
              </button>
              <button className="w-full text-left px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
                Send Bulk Notifications
              </button>
              <button className="w-full text-left px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
                Update Interest Rates
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
