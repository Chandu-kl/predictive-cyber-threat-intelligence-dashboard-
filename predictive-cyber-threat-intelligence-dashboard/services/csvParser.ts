
import { ThreatData } from '../types';

export const parseCSV = (file: File): Promise<ThreatData[]> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (event) => {
      try {
        const csvText = event.target?.result as string;
        const lines = csvText.trim().split(/\r\n|\n/);
        
        if (lines.length < 2) {
          throw new Error("CSV must have a header row and at least one data row.");
        }
        
        const header = lines[0].split(',').map(h => h.trim());
        const data: ThreatData[] = [];

        for (let i = 1; i < lines.length; i++) {
          const values = lines[i].split(',');
          if (values.length !== header.length) {
            console.warn(`Skipping malformed row ${i + 1}: ${lines[i]}`);
            continue;
          }
          
          const entry: any = {};
          header.forEach((key, index) => {
            entry[key] = values[index].trim();
          });
          
          data.push({
            timestamp: entry.timestamp,
            threat_type: entry.threat_type,
            source_ip: entry.source_ip,
            destination_ip: entry.destination_ip,
            severity: parseInt(entry.severity, 10),
            status: entry.status as 'blocked' | 'detected' | 'quarantined' | 'allowed',
            protocol: entry.protocol,
            port: parseInt(entry.port, 10),
            payload_size: parseInt(entry.payload_size, 10),
          });
        }
        resolve(data);
      } catch (error) {
        reject(error);
      }
    };

    reader.onerror = (error) => {
      reject(error);
    };

    reader.readAsText(file);
  });
};
