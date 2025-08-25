import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { 
  CreditCard, 
  TrendingUp, 
  Clock, 
  CheckCircle,
  DollarSign,
  Calendar,
  AlertCircle,
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { userData } = useAuth();
  const [stats, setStats] = useState({
    totalApplications: 3,
    approvedLoans: 1,
    pendingApplications: 2,
    totalLoanAmount: 25000,
    monthlyPayment: 850,
    nextPaymentDue: '2025-02-15'
  });

  const quickActions = [
    {
      title: 'Apply for New Loan',
      description: 'Start a new loan application',
      icon: CreditCard,
      href: '/apply',
      color: 'bg-blue-500',
      hoverColor: 'hover:bg-blue-600'
    },
    {
      title: 'View Applications',
      description: 'Track your application status',
      icon: Clock,
      href: '/applications',
      color: 'bg-purple-500',
      hoverColor: 'hover:bg-purple-600'
    },
    {
      title: 'Payment Schedule',
      description: 'View upcoming payments',
      icon: Calendar,
      href: '/schedule',
      color: 'bg-green-500',
      hoverColor: 'hover:bg-green-600'
    }
  ];

  const statCards = [
    {
      title: 'Total Applications',
      value: stats.totalApplications,
      icon: CreditCard,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      title: 'Approved Loans',
      value: stats.approvedLoans,
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      title: 'Pending Applications',
      value: stats.pendingApplications,
      icon: Clock,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100'
    },
    {
      title: 'Total Loan Amount',
      value: `$${stats.totalLoanAmount.toLocaleString()}`,
      icon: DollarSign,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white"
      >
        <h1 className="text-3xl font-bold mb-2">
          Welcome back, {userData?.firstName}!
        </h1>
        <p className="text-blue-100 mb-6">
          Here's what's happening with your loans and applications
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <p className="text-sm text-blue-200 mb-1">Monthly Payment</p>
            <p className="text-2xl font-bold">${stats.monthlyPayment}</p>
          </div>
          <div>
            <p className="text-sm text-blue-200 mb-1">Next Payment Due</p>
            <p className="text-2xl font-bold">{stats.nextPaymentDue}</p>
          </div>
        </div>
      </motion.div>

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
                </div>
                <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <motion.div
                key={action.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  to={action.href}
                  className={`block p-6 rounded-xl text-white ${action.color} ${action.hoverColor} transition-colors group`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <Icon className="w-8 h-8" />
                    <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{action.title}</h3>
                  <p className="text-sm opacity-90">{action.description}</p>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Activity</h2>
        <div className="space-y-4">
          <div className="flex items-center p-4 bg-green-50 rounded-lg">
            <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
            <div>
              <p className="font-medium text-gray-900">Personal Loan Approved</p>
              <p className="text-sm text-gray-600">$15,000 loan approved - January 20, 2025</p>
            </div>
          </div>
          <div className="flex items-center p-4 bg-yellow-50 rounded-lg">
            <Clock className="w-5 h-5 text-yellow-600 mr-3" />
            <div>
              <p className="font-medium text-gray-900">Home Improvement Loan Under Review</p>
              <p className="text-sm text-gray-600">$10,000 loan application - January 18, 2025</p>
            </div>
          </div>
          <div className="flex items-center p-4 bg-blue-50 rounded-lg">
            <AlertCircle className="w-5 h-5 text-blue-600 mr-3" />
            <div>
              <p className="font-medium text-gray-900">Payment Due Soon</p>
              <p className="text-sm text-gray-600">$850 payment due on February 15, 2025</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;