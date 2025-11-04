import React from 'react';
import { Routes, Route } from 'react-router-dom';
import MortgageApplicationForm from './components/MortgageApp/MortgageApplication';
import Applications from './components/Applications/Applications';
import EditMortgage from './components/EditMortgage/EditMortgage';
import UploadDocuments from './components/MortgageApp/Documents/UploadDocuments';

const FactFindApp = () => {
  return (
    <div className="inner-app">
      <Routes>
        <Route path="/" element={<Applications />} />
        <Route path='/mortgage/application' element={<MortgageApplicationForm />} />
        <Route path='/mortgage/edit-existing-mortgage' element={<EditMortgage />} />
        <Route path='/mortgage/upload-documents' element={<UploadDocuments />} />
      </Routes>
    </div>
  );
};

export default FactFindApp;