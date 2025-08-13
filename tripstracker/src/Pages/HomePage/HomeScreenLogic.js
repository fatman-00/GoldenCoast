import { useState } from 'react';

export const useHomeScreenLogic = () => {
  const [showReport, setShowReport] = useState(false);

  const toggleReport = () => setShowReport(prev => !prev);

  return {
    showReport,
    toggleReport,
  };
};