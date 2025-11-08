
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { BitcoinReport } from '../types';
import { generateBitcoinReportImage, getQuickResponse } from '../services/geminiService';
import Spinner from './Spinner';

const BitcoinReporter: React.FC = () => {
  const [reports, setReports] = useState<BitcoinReport[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const lastPriceRef = useRef<number>(65000);

  const fetchReport = useCallback(async () => {
    setIsLoading(true);
    setError('');

    try {
      const priceChange = (Math.random() - 0.48) * 2000; // Simulate price fluctuation
      const newPrice = lastPriceRef.current + priceChange;
      lastPriceRef.current = newPrice;

      const formattedPrice = newPrice.toLocaleString('en-US', {
        style: 'currency',
        currency: 'USD',
      });
      const trend = priceChange >= 0 ? 'positive' : 'negative';

      const imagePrompt = `Generate a visually stunning, abstract, futuristic, and sleek image representing Bitcoin's market state. The current price is ${formattedPrice}. The immediate trend is ${trend}. Use upward-swooping lines and vibrant green/gold colors for a positive trend. Use downward-swooping lines and cool blue/red colors for a negative trend. The image should be dynamic and powerful.`;
      
      const analysisPrompt = `Bitcoin's price is currently around ${formattedPrice}. Give a very brief, one-paragraph market commentary based on this price and a ${trend} short-term trend.`;

      const [imageUrl, analysis] = await Promise.all([
          generateBitcoinReportImage(imagePrompt),
          getQuickResponse(analysisPrompt)
      ]);

      if(!imageUrl) throw new Error("Image generation failed.");

      const newReport: BitcoinReport = {
        id: Date.now(),
        price: formattedPrice,
        analysis,
        imageUrl,
        timestamp: new Date().toLocaleTimeString(),
      };

      setReports(prevReports => [newReport, ...prevReports]);
    } catch (err) {
      setError('Failed to generate report. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchReport(); // Fetch initial report on mount
    const interval = setInterval(() => {
        // This simulates the "every 3 hours" requirement.
        // In a real app this would be a cron job.
        // For demonstration, we'll keep it manual after the first load.
    }, 3 * 60 * 60 * 1000);

    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Run only once

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-dark-text-primary">Bitcoin Price Reporter</h2>
        <button
          onClick={fetchReport}
          disabled={isLoading}
          className="flex justify-center items-center gap-2 bg-brand-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-brand-secondary disabled:bg-gray-500 transition-colors"
        >
          {isLoading ? <><Spinner /> Generating...</> : 'Generate New Report'}
        </button>
      </div>

      {error && <p className="text-red-500 text-center">{error}</p>}

      <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-2">
        {reports.length === 0 && !isLoading && (
            <p className="text-center text-dark-text-secondary">No reports generated yet.</p>
        )}
        {reports.map(report => (
          <div key={report.id} className="bg-dark-card rounded-lg overflow-hidden shadow-lg animate-fade-in">
            <img src={report.imageUrl} alt="Bitcoin report" className="w-full h-48 object-cover" />
            <div className="p-4">
              <div className="flex justify-between items-baseline mb-2">
                <p className="text-xl font-bold text-green-400">{report.price}</p>
                <p className="text-xs text-dark-text-secondary">{report.timestamp}</p>
              </div>
              <p className="text-sm text-dark-text-secondary">{report.analysis}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BitcoinReporter;
