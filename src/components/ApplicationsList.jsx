import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '../config/firebase';
import { useAuth } from '../contexts/AuthContext';
import { Clock, CheckCircle, XCircle, Eye, FileText, DollarSign, Calendar, AlertCircle } from 'lucide-react';

const ApplicationsList = () => {
  const { user } = useAuth();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const fetchApplications = async () => {
      try {
        const q = query(
          collection(db, 'applications'),
          where('userId', '==', user.uid)
        );
        const querySnapshot = await getDocs(q);
        const apps = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setApplications(apps);
      } catch (err) {
        console.error('Error fetching applications:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, [user]);

  const getStatusConfig = (status) => {
    switch (status) {
      case 'approved':
        return { label: 'Approved', color: 'text-green-700', bgColor: 'bg-green-100', icon: CheckCircle, progressWidth: '100%' };
      case 'under_review':
        return { label: 'Under Review', color: 'text-blue-700', bgColor: 'bg-blue-100', icon: Clock, progressWidth: '60%' };
      case 'pending_documents':
        return { label: 'Pending Documents', color: 'text-yellow-700', bgColor: 'bg-yellow-100', icon: AlertCircle, progressWidth: '30%' };
      case 'rejected':
        return { label: 'Rejected', color: 'text-red-700', bgColor: 'bg-red-100', icon: XCircle, progressWidth: '100%' };
      default:
        return { label: 'Unknown', color: 'text-gray-700', bgColor: 'bg-gray-100', icon: Clock, progressWidth: '0%' };
    }
  };

  const ApplicationCard = ({ application, index }) => {
    const statusConfig = getStatusConfig(application.status);
    const StatusIcon = statusConfig.icon;

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 }}
        className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
      >
        <div className="p-6">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">{application.loanDetails?.loanType || 'Loan'}</h3>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                ${application.loanDetails?.loanAmount?.toLocaleString() || '0'}
              </p>
            </div>
            <div className={`px-3 py-1 rounded-full flex items-center ${statusConfig.bgColor}`}>
              <StatusIcon className={`w-4 h-4 mr-2 ${statusConfig.color}`} />
              <span className={`text-sm font-medium ${statusConfig.color}`}>{statusConfig.label}</span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mb-4">
            <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
              <span>Application Progress</span>
              <span>{statusConfig.progressWidth}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all duration-500 ${
                  application.status === 'approved' ? 'bg-green-500' :
                  application.status === 'rejected' ? 'bg-red-500' :
                  application.status === 'under_review' ? 'bg-blue-500' :
                  'bg-yellow-500'
                }`}
                style={{ width: statusConfig.progressWidth }}
              />
            </div>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="flex items-center text-sm text-gray-600">
              <FileText className="w-4 h-4 mr-2" />
              <span>{application.loanDetails?.loanPurpose || 'N/A'}</span>
            </div>
            <div className="flex items-center text-sm text-gray-600">
              <Calendar className="w-4 h-4 mr-2" />
              <span>{application.loanDetails?.preferredTerm || 0} months</span>
            </div>
            <div className="flex items-center text-sm text-gray-600">
              <Clock className="w-4 h-4 mr-2" />
              <span>Submitted: {application.createdAt?.toDate ? application.createdAt.toDate().toLocaleDateString() : 'N/A'}</span>
            </div>
            <div className="flex items-center text-sm text-gray-600">
              <AlertCircle className="w-4 h-4 mr-2" />
              <span>Updated: {application.updatedAt?.toDate ? application.updatedAt.toDate().toLocaleDateString() : 'N/A'}</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3">
            <button className="flex items-center px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
              <Eye className="w-4 h-4 mr-2" /> View Details
            </button>
          </div>
        </div>
      </motion.div>
    );
  };

  if (loading) return <p className="text-center text-gray-500">Loading applications...</p>;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Applications</h1>
          <p className="text-gray-600 mt-1">Track the status of your loan applications</p>
        </div>
      </div>

      {/* Applications List */}
      <div className="space-y-4">
        {applications.length > 0 ? (
          applications.map((application, index) => (
            <ApplicationCard key={application.id} application={application} index={index} />
          ))
        ) : (
          <div className="text-center py-12">
            <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No Applications Yet</h3>
            <p className="text-gray-600 mb-6">You haven't submitted any loan applications yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ApplicationsList;
