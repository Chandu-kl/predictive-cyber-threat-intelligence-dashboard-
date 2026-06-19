import React, { useState } from 'react';
import { ThreatData } from './types';
import { parseCSV } from './services/csvParser';
import Header from './components/Header';
import FileUpload from './components/FileUpload';
import Dashboard from './components/Dashboard';

const App: React.FC = () => {
  const [threatData, setThreatData] = useState<ThreatData[] | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string>('');

  const handleFileUpload = async (file: File) => {
    if (!file) return;

    setIsLoading(true);
    setError(null);
    setThreatData(null);
    setFileName(file.name);

    try {
      // Use a small delay to make the loader visible for local processing
      // This improves UX as instant changes can be jarring.
      await new Promise(resolve => setTimeout(resolve, 500)); 

      const parsedData = await parseCSV(file);
      if (parsedData.length === 0) {
        throw new Error("CSV file is empty or invalid. Please ensure it has a header row and data.");
      }
      setThreatData(parsedData);

    } catch (err) {
      if (err instanceof Error) {
        setError(`Error processing file: ${err.message}`);
      } else {
        setError("An unknown error occurred.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setThreatData(null);
    setError(null);
    setIsLoading(false);
    setFileName('');
  };


  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        {!threatData && (
            <FileUpload onFileUpload={handleFileUpload} isLoading={isLoading} />
        )}

        {error && (
            <div className="mt-8 text-center bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
                <strong className="font-bold">Error:</strong>
                <span className="block sm:inline ml-2">{error}</span>
                <button onClick={handleReset} className="ml-4 bg-red-500 text-white font-bold py-1 px-3 rounded hover:bg-red-700 transition-colors">
                    Try Again
                </button>
            </div>
        )}

        <Dashboard 
            data={threatData}
            isLoading={isLoading && !error}
            fileName={fileName}
            onReset={handleReset}
        />
      </main>
    </div>
  );
};

export default App;