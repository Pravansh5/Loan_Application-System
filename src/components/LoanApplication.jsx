import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db, storage } from '../config/firebase';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

import { 
    User, 
    DollarSign, 
    FileText, 
    CheckCircle,
    ArrowLeft,
    ArrowRight,
    Upload,
    Info
} from 'lucide-react';
import toast from 'react-hot-toast';

const LoanApplication = () => {
    const [currentStep, setCurrentStep] = useState(1);
    const { user } = useAuth();
  const [formData, setFormData] = useState({
    // Personal Information
    personalInfo: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      dateOfBirth: '',
      ssn: '',
      address: '',
      city: '',
      state: '',
      zipCode: ''
    },
    // Financial Information
    financialInfo: {
      employmentStatus: '',
      employer: '',
      jobTitle: '',
      workDuration: '',
      annualIncome: '',
      monthlyExpenses: '',
      existingDebts: '',
      bankName: '',
      accountType: ''
    },
    // Loan Details
    loanDetails: {
      loanType: '',
      loanAmount: '',
      loanPurpose: '',
      preferredTerm: '',
      collateral: ''
    },
    // Documents
    documents: {
      idDocument: null,
      incomeProof: null,
      bankStatements: null,
      employmentVerification: null
    }
  });

  const steps = [
    {
      id: 1,
      title: 'Personal Information',
      icon: User,
      description: 'Basic personal details'
    },
    {
      id: 2,
      title: 'Financial Information',
      icon: DollarSign,
      description: 'Employment and income details'
    },
    {
      id: 3,
      title: 'Loan Details',
      icon: FileText,
      description: 'Loan requirements and purpose'
    },
    {
      id: 4,
      title: 'Documents',
      icon: Upload,
      description: 'Upload required documents'
    },
    {
      id: 5,
      title: 'Review & Submit',
      icon: CheckCircle,
      description: 'Review and submit application'
    }
  ];

  const handleInputChange = (section, field, value) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  const handleFileUpload = (field, file) => {
    setFormData(prev => ({
      ...prev,
      documents: {
        ...prev.documents,
        [field]: file
      }
    }));
  };

  const nextStep = () => {
    if (validateCurrentStep()) {
      setCurrentStep(prev => Math.min(prev + 1, steps.length));
    }
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const validateCurrentStep = () => {
    switch (currentStep) {
      case 1:
        const personalRequired = ['firstName', 'lastName', 'email', 'phone', 'address', 'city', 'state', 'zipCode'];
        return personalRequired.every(field => formData.personalInfo[field].trim() !== '');
      case 2:
        const financialRequired = ['employmentStatus', 'annualIncome', 'monthlyExpenses'];
        return financialRequired.every(field => formData.financialInfo[field].trim() !== '');
      case 3:
        const loanRequired = ['loanType', 'loanAmount', 'loanPurpose', 'preferredTerm'];
        return loanRequired.every(field => formData.loanDetails[field].trim() !== '');
      default:
        return true;
    }
  };

 const handleSubmit = async () => {
  if (!user) return;

  const sanitizeData = (data) => {
    const obj = {};
    for (const key in data) {
      obj[key] = data[key] !== undefined && data[key] !== null ? data[key] : null;
    }
    return obj;
  };

  try {
    // Step 1: Upload documents to Storage and get URLs
    const uploadedDocuments = {};
    for (const key in formData.documents) {
      const file = formData.documents[key];
      if (file) {
        const storageRef = ref(
          storage,
          `applications/${user.uid}/${key}_${Date.now()}`
        );
        await uploadBytes(storageRef, file);
        const url = await getDownloadURL(storageRef);
        uploadedDocuments[key] = url;
      } else {
        uploadedDocuments[key] = null;
      }
    }

    // Step 2: Add application to Firestore
    const docRef = await addDoc(collection(db, "applications"), {
      userId: user.uid,
      personalInfo: sanitizeData(formData.personalInfo),
      financialInfo: sanitizeData(formData.financialInfo),
      loanDetails: sanitizeData(formData.loanDetails),
      documents: uploadedDocuments,
      status: "pending",
      createdAt: serverTimestamp()
    });

    toast.success("Application submitted successfully!");
    console.log("Application ID:", docRef.id);

    // Reset form
    setCurrentStep(1);
    setFormData({
      personalInfo: { firstName:'', lastName:'', email:'', phone:'', dateOfBirth:'', ssn:'', address:'', city:'', state:'', zipCode:'' },
      financialInfo: { employmentStatus:'', employer:'', jobTitle:'', workDuration:'', annualIncome:'', monthlyExpenses:'', existingDebts:'', bankName:'', accountType:'' },
      loanDetails: { loanType:'', loanAmount:'', loanPurpose:'', preferredTerm:'', collateral:'' },
      documents: { idDocument:null, incomeProof:null, bankStatements:null, employmentVerification:null }
    });

  } catch (err) {
    console.error("Failed to submit application:", err);
    toast.error("Failed to submit application");
  }
};


  const renderPersonalInfoStep = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            First Name *
          </label>
          <input
            type="text"
            value={formData.personalInfo.firstName}
            onChange={(e) => handleInputChange('personalInfo', 'firstName', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Enter your first name"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Last Name *
          </label>
          <input
            type="text"
            value={formData.personalInfo.lastName}
            onChange={(e) => handleInputChange('personalInfo', 'lastName', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Enter your last name"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email Address *
          </label>
          <input
            type="email"
            value={formData.personalInfo.email}
            onChange={(e) => handleInputChange('personalInfo', 'email', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Enter your email"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Phone Number *
          </label>
          <input
            type="tel"
            value={formData.personalInfo.phone}
            onChange={(e) => handleInputChange('personalInfo', 'phone', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Enter your phone number"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Address *
        </label>
        <input
          type="text"
          value={formData.personalInfo.address}
          onChange={(e) => handleInputChange('personalInfo', 'address', e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Enter your address"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            City *
          </label>
          <input
            type="text"
            value={formData.personalInfo.city}
            onChange={(e) => handleInputChange('personalInfo', 'city', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="City"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            State *
          </label>
          <select
            value={formData.personalInfo.state}
            onChange={(e) => handleInputChange('personalInfo', 'state', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Select State</option>
            <option value="CA">California</option>
            <option value="NY">New York</option>
            <option value="TX">Texas</option>
            <option value="FL">Florida</option>
            {/* Add more states */}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            ZIP Code *
          </label>
          <input
            type="text"
            value={formData.personalInfo.zipCode}
            onChange={(e) => handleInputChange('personalInfo', 'zipCode', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="ZIP Code"
          />
        </div>
      </div>
    </div>
  );

  const renderFinancialInfoStep = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Employment Status *
          </label>
          <select
            value={formData.financialInfo.employmentStatus}
            onChange={(e) => handleInputChange('financialInfo', 'employmentStatus', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Select Employment Status</option>
            <option value="full-time">Full-time Employee</option>
            <option value="part-time">Part-time Employee</option>
            <option value="self-employed">Self-employed</option>
            <option value="unemployed">Unemployed</option>
            <option value="retired">Retired</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Annual Income *
          </label>
          <input
            type="number"
            value={formData.financialInfo.annualIncome}
            onChange={(e) => handleInputChange('financialInfo', 'annualIncome', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Enter annual income"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Employer
          </label>
          <input
            type="text"
            value={formData.financialInfo.employer}
            onChange={(e) => handleInputChange('financialInfo', 'employer', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Company name"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Job Title
          </label>
          <input
            type="text"
            value={formData.financialInfo.jobTitle}
            onChange={(e) => handleInputChange('financialInfo', 'jobTitle', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Your job title"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Monthly Expenses *
          </label>
          <input
            type="number"
            value={formData.financialInfo.monthlyExpenses}
            onChange={(e) => handleInputChange('financialInfo', 'monthlyExpenses', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Total monthly expenses"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Existing Debts
          </label>
          <input
            type="number"
            value={formData.financialInfo.existingDebts}
            onChange={(e) => handleInputChange('financialInfo', 'existingDebts', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Total existing debt"
          />
        </div>
      </div>
    </div>
  );

  const renderLoanDetailsStep = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Loan Type *
          </label>
          <select
            value={formData.loanDetails.loanType}
            onChange={(e) => handleInputChange('loanDetails', 'loanType', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Select Loan Type</option>
            <option value="personal">Personal Loan</option>
            <option value="auto">Auto Loan</option>
            <option value="home">Home Loan</option>
            <option value="business">Business Loan</option>
            <option value="student">Student Loan</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Loan Amount *
          </label>
          <input
            type="number"
            value={formData.loanDetails.loanAmount}
            onChange={(e) => handleInputChange('loanDetails', 'loanAmount', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Requested amount"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Loan Purpose *
        </label>
        <textarea
          value={formData.loanDetails.loanPurpose}
          onChange={(e) => handleInputChange('loanDetails', 'loanPurpose', e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          rows="4"
          placeholder="Describe the purpose of this loan"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Preferred Term *
        </label>
        <select
          value={formData.loanDetails.preferredTerm}
          onChange={(e) => handleInputChange('loanDetails', 'preferredTerm', e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="">Select Term</option>
          <option value="12">12 months</option>
          <option value="24">24 months</option>
          <option value="36">36 months</option>
          <option value="48">48 months</option>
          <option value="60">60 months</option>
        </select>
      </div>
    </div>
  );

  const renderDocumentsStep = () => (
    <div className="space-y-6">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start">
          <Info className="w-5 h-5 text-blue-600 mt-0.5 mr-3" />
          <div>
            <h4 className="text-sm font-medium text-blue-800">Required Documents</h4>
            <p className="text-sm text-blue-700 mt-1">
              Please upload clear, legible copies of the required documents. Accepted formats: PDF, JPG, PNG.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[
          { key: 'idDocument', label: 'Government ID', required: true },
          { key: 'incomeProof', label: 'Proof of Income', required: true },
          { key: 'bankStatements', label: 'Bank Statements', required: false },
          { key: 'employmentVerification', label: 'Employment Verification', required: false }
        ].map((doc) => (
          <div key={doc.key} className="border border-gray-300 rounded-lg p-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {doc.label} {doc.required && '*'}
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors">
              <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
              <p className="text-sm text-gray-600 mb-2">
                Drop file here or click to browse
              </p>
              <input
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={(e) => handleFileUpload(doc.key, e.target.files[0])}
                className="hidden"
                id={doc.key}
              />
              <label
                htmlFor={doc.key}
                className="text-blue-600 hover:text-blue-700 cursor-pointer text-sm font-medium"
              >
                Choose File
              </label>
              {formData.documents[doc.key] && (
                <p className="text-sm text-green-600 mt-2">
                  ✓ {formData.documents[doc.key].name}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderReviewStep = () => (
    <div className="space-y-8">
      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <div className="flex items-center">
          <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
          <div>
            <h4 className="text-sm font-medium text-green-800">Application Ready</h4>
            <p className="text-sm text-green-700">
              Please review your information before submitting.
            </p>
          </div>
        </div>
      </div>

      {/* Review sections */}
      <div className="space-y-6">
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Personal Information</h3>
          <div className="grid grid-cols-2 gap-4">
            <p><span className="font-medium">Name:</span> {formData.personalInfo.firstName} {formData.personalInfo.lastName}</p>
            <p><span className="font-medium">Email:</span> {formData.personalInfo.email}</p>
            <p><span className="font-medium">Phone:</span> {formData.personalInfo.phone}</p>
            <p><span className="font-medium">Address:</span> {formData.personalInfo.address}, {formData.personalInfo.city}, {formData.personalInfo.state} {formData.personalInfo.zipCode}</p>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Loan Details</h3>
          <div className="grid grid-cols-2 gap-4">
            <p><span className="font-medium">Loan Type:</span> {formData.loanDetails.loanType}</p>
            <p><span className="font-medium">Amount:</span> ${Number(formData.loanDetails.loanAmount).toLocaleString()}</p>
            <p><span className="font-medium">Term:</span> {formData.loanDetails.preferredTerm} months</p>
            <p><span className="font-medium">Annual Income:</span> ${Number(formData.financialInfo.annualIncome).toLocaleString()}</p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isActive = currentStep === step.id;
            const isCompleted = currentStep > step.id;
            
            return (
              <div key={step.id} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div className={`
                    w-12 h-12 rounded-full flex items-center justify-center border-2 transition-colors
                    ${isCompleted ? 'bg-green-500 border-green-500 text-white' : 
                      isActive ? 'bg-blue-500 border-blue-500 text-white' : 
                      'bg-gray-100 border-gray-300 text-gray-500'}
                  `}>
                    {isCompleted ? <CheckCircle className="w-6 h-6" /> : <Icon className="w-6 h-6" />}
                  </div>
                  <div className="mt-2 text-center">
                    <p className={`text-sm font-medium ${isActive ? 'text-blue-600' : isCompleted ? 'text-green-600' : 'text-gray-500'}`}>
                      {step.title}
                    </p>
                    <p className="text-xs text-gray-400">{step.description}</p>
                  </div>
                </div>
                {index < steps.length - 1 && (
                  <div className={`
                    flex-1 h-0.5 mx-4 transition-colors
                    ${currentStep > step.id ? 'bg-green-500' : 'bg-gray-300'}
                  `} />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Form Content */}
      <motion.div
        className="bg-white rounded-2xl shadow-lg p-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {currentStep === 1 && renderPersonalInfoStep()}
            {currentStep === 2 && renderFinancialInfoStep()}
            {currentStep === 3 && renderLoanDetailsStep()}
            {currentStep === 4 && renderDocumentsStep()}
            {currentStep === 5 && renderReviewStep()}
          </motion.div>
        </AnimatePresence>

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={prevStep}
            disabled={currentStep === 1}
            className="flex items-center px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Previous
          </motion.button>

          {currentStep < steps.length ? (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={nextStep}
              className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Next
              <ArrowRight className="w-4 h-4 ml-2" />
            </motion.button>
          ) : (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleSubmit}
              className="flex items-center px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <CheckCircle className="w-4 h-4 mr-2" />
              Submit Application
            </motion.button>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default LoanApplication;