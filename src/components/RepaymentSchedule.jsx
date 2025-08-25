import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { format, addMonths, startOfMonth, isSameMonth, isToday, isPast, isFuture } from 'date-fns';
import { 
  Calendar as CalendarIcon, 
  DollarSign, 
  CheckCircle, 
  AlertCircle,
  Clock,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  Download
} from 'lucide-react';

const RepaymentSchedule = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedPayment, setSelectedPayment] = useState(null);

  // Mock payment data
  const [payments] = useState([
    {
      id: 1,
      loanId: 'LOAN001',
      loanType: 'Personal Loan',
      amount: 474,
      dueDate: new Date('2025-02-15'),
      status: 'upcoming',
      principal: 374,
      interest: 100,
      balance: 14526
    },
    {
      id: 2,
      loanId: 'LOAN001',
      loanType: 'Personal Loan',
      amount: 474,
      dueDate: new Date('2025-01-15'),
      status: 'paid',
      principal: 371,
      interest: 103,
      balance: 14900,
      paidDate: new Date('2025-01-14')
    },
    {
      id: 3,
      loanId: 'LOAN001',
      loanType: 'Personal Loan',
      amount: 474,
      dueDate: new Date('2025-03-15'),
      status: 'upcoming',
      principal: 377,
      interest: 97,
      balance: 14149
    },
    {
      id: 4,
      loanId: 'LOAN001',
      loanType: 'Personal Loan',
      amount: 474,
      dueDate: new Date('2025-04-15'),
      status: 'upcoming',
      principal: 379,
      interest: 95,
      balance: 13770
    },
    {
      id: 5,
      loanId: 'LOAN002',
      loanType: 'Auto Loan',
      amount: 650,
      dueDate: new Date('2025-02-20'),
      status: 'upcoming',
      principal: 550,
      interest: 100,
      balance: 24450
    }
  ]);

  const getPaymentStatus = (payment) => {
    const today = new Date();
    const dueDate = new Date(payment.dueDate);
    
    if (payment.status === 'paid') {
      return {
        label: 'Paid',
        color: 'text-green-700',
        bgColor: 'bg-green-100',
        borderColor: 'border-green-200',
        icon: CheckCircle
      };
    }
    
    if (isPast(dueDate) && !isSameMonth(dueDate, today)) {
      return {
        label: 'Overdue',
        color: 'text-red-700',
        bgColor: 'bg-red-100',
        borderColor: 'border-red-200',
        icon: AlertCircle
      };
    }
    
    if (isSameMonth(dueDate, today)) {
      return {
        label: 'Due This Month',
        color: 'text-orange-700',
        bgColor: 'bg-orange-100',
        borderColor: 'border-orange-200',
        icon: Clock
      };
    }
    
    return {
      label: 'Upcoming',
      color: 'text-blue-700',
      bgColor: 'bg-blue-100',
      borderColor: 'border-blue-200',
      icon: Clock
    };
  };

  const getCalendarDays = () => {
    const start = startOfMonth(currentDate);
    const days = [];
    
    for (let i = 0; i < 42; i++) {
      const day = addMonths(start, 0);
      day.setDate(start.getDate() + i - start.getDay());
      days.push(day);
    }
    
    return days;
  };

  const getPaymentForDate = (date) => {
    return payments.find(payment => {
      const paymentDate = new Date(payment.dueDate);
      return paymentDate.getDate() === date.getDate() &&
             paymentDate.getMonth() === date.getMonth() &&
             paymentDate.getFullYear() === date.getFullYear();
    });
  };

  const previousMonth = () => {
    setCurrentDate(prev => addMonths(prev, -1));
  };

  const nextMonth = () => {
    setCurrentDate(prev => addMonths(prev, 1));
  };

  const upcomingPayments = payments
    .filter(p => p.status !== 'paid' && isFuture(p.dueDate))
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Repayment Schedule</h1>
          <p className="text-gray-600 mt-1">Track and manage your loan payments</p>
        </div>
        <button className="flex items-center px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
          <Download className="w-4 h-4 mr-2" />
          Export Schedule
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { 
            label: 'Next Payment Due', 
            value: format(new Date('2025-02-15'), 'MMM dd'), 
            amount: '$1,124',
            color: 'text-orange-600',
            bgColor: 'bg-orange-100' 
          },
          { 
            label: 'Monthly Payment', 
            value: '$1,124', 
            amount: 'Total',
            color: 'text-blue-600',
            bgColor: 'bg-blue-100' 
          },
          { 
            label: 'Remaining Balance', 
            value: '$38,976', 
            amount: 'All Loans',
            color: 'text-purple-600',
            bgColor: 'bg-purple-100' 
          },
          { 
            label: 'Payments Made', 
            value: '1', 
            amount: 'This Year',
            color: 'text-green-600',
            bgColor: 'bg-green-100' 
          }
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white p-6 rounded-xl shadow-sm"
          >
            <div className={`w-10 h-10 rounded-lg ${stat.bgColor} flex items-center justify-center mb-3`}>
              <DollarSign className={`w-5 h-5 ${stat.color}`} />
            </div>
            <p className="text-sm font-medium text-gray-600">{stat.label}</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
            <p className="text-sm text-gray-500">{stat.amount}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-2 bg-white rounded-xl shadow-sm p-6"
        >
          {/* Calendar Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">
              {format(currentDate, 'MMMM yyyy')}
            </h2>
            <div className="flex items-center space-x-2">
              <button
                onClick={previousMonth}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextMonth}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-1">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} className="p-3 text-center text-sm font-medium text-gray-500">
                {day}
              </div>
            ))}
            
            {getCalendarDays().map((day, index) => {
              const payment = getPaymentForDate(day);
              const isCurrentMonth = isSameMonth(day, currentDate);
              const isCurrentDay = isToday(day);

              return (
                <div
                  key={index}
                  className={`
                    p-3 min-h-[60px] border border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors
                    ${!isCurrentMonth ? 'text-gray-300 bg-gray-50' : ''}
                    ${isCurrentDay ? 'bg-blue-50 border-blue-200' : ''}
                  `}
                  onClick={() => payment && setSelectedPayment(payment)}
                >
                  <div className={`text-sm font-medium ${isCurrentDay ? 'text-blue-600' : ''}`}>
                    {day.getDate()}
                  </div>
                  
                  {payment && (
                    <div className={`
                      mt-1 px-2 py-1 rounded text-xs font-medium truncate
                      ${getPaymentStatus(payment).bgColor}
                      ${getPaymentStatus(payment).color}
                    `}>
                      ${payment.amount}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Legend */}
          <div className="flex items-center justify-center mt-6 space-x-4">
            {[
              { label: 'Paid', color: 'bg-green-100 text-green-700' },
              { label: 'Due Soon', color: 'bg-orange-100 text-orange-700' },
              { label: 'Upcoming', color: 'bg-blue-100 text-blue-700' },
              { label: 'Overdue', color: 'bg-red-100 text-red-700' }
            ].map(item => (
              <div key={item.label} className="flex items-center">
                <div className={`w-3 h-3 rounded-full ${item.color} mr-2`} />
                <span className="text-xs text-gray-600">{item.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Upcoming Payments */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Payments</h3>
            <div className="space-y-3">
              {upcomingPayments.slice(0, 5).map((payment) => {
                const status = getPaymentStatus(payment);
                const StatusIcon = status.icon;

                return (
                  <div
                    key={payment.id}
                    className={`p-4 rounded-lg border ${status.borderColor} ${status.bgColor} cursor-pointer hover:shadow-sm transition-shadow`}
                    onClick={() => setSelectedPayment(payment)}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center">
                        <StatusIcon className={`w-4 h-4 mr-2 ${status.color}`} />
                        <span className={`text-sm font-medium ${status.color}`}>
                          {status.label}
                        </span>
                      </div>
                      <span className="text-sm font-bold text-gray-900">
                        ${payment.amount}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-1">{payment.loanType}</p>
                    <p className="text-xs text-gray-500">
                      Due {format(payment.dueDate, 'MMM dd, yyyy')}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button className="w-full flex items-center justify-center px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                <CreditCard className="w-4 h-4 mr-2" />
                Make Payment
              </button>
              <button className="w-full flex items-center justify-center px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                <CalendarIcon className="w-4 h-4 mr-2" />
                Set Up Auto-Pay
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Payment Details Modal */}
      {selectedPayment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl shadow-xl max-w-md w-full p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Payment Details</h3>
              <button
                onClick={() => setSelectedPayment(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-600">Loan Type</p>
                <p className="font-medium">{selectedPayment.loanType}</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Amount</p>
                  <p className="font-medium text-lg">${selectedPayment.amount}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Due Date</p>
                  <p className="font-medium">{format(selectedPayment.dueDate, 'MMM dd, yyyy')}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Principal</p>
                  <p className="font-medium">${selectedPayment.principal}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Interest</p>
                  <p className="font-medium">${selectedPayment.interest}</p>
                </div>
              </div>

              <div>
                <p className="text-sm text-gray-600">Remaining Balance</p>
                <p className="font-medium text-lg">${selectedPayment.balance.toLocaleString()}</p>
              </div>

              {selectedPayment.status === 'paid' && selectedPayment.paidDate && (
                <div className="bg-green-50 rounded-lg p-3">
                  <p className="text-sm text-green-700">
                    Paid on {format(selectedPayment.paidDate, 'MMM dd, yyyy')}
                  </p>
                </div>
              )}

              {selectedPayment.status !== 'paid' && (
                <button className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors">
                  Make Payment
                </button>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default RepaymentSchedule;