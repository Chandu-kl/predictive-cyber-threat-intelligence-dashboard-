# Predictive Cyber Threat Intelligence Dashboard

This project is an advanced, AI-powered web application designed for cybersecurity analysts. It allows users to upload CSV files containing threat data to generate an interactive dashboard with visualizations, automated offline analysis, and predictive insights powered by the Google Gemini API.

A key feature of this application is its commitment to privacy. All CSV parsing and data processing for visualizations are handled entirely offline, within the user's browser. The raw data is never uploaded to any server. Only a summarized, anonymized statistical abstract is sent to the AI for generating predictive intelligence.

## Key Features

- **Interactive Dashboard**: Rich, interactive charts to visualize threat data from multiple perspectives (threats over time, by type, by status).
- **100% Offline CSV Processing**: Uploaded CSV files are parsed and processed directly in the browser. Your raw data never leaves your machine, ensuring complete privacy and security.
- **AI-Powered Predictive Insights**: Generates a structured analysis of future threats, emerging patterns, and actionable recommendations by sending an anonymized data summary to the Google Gemini API.
- **Automated Offline Analysis**: An initial, rule-based analysis runs locally to provide instant insights on top attackers, most targeted systems, and high-risk threat types.
- **Responsive Design**: A clean, modern, and responsive user interface built with Tailwind CSS.
- **Light Theme**: A professional and easy-to-read light theme UI.

## Technology Stack

- **Frontend**: React, TypeScript
- **Styling**: Tailwind CSS
- **Charting**: Recharts
- **AI**: Google Gemini API (`gemini-2.5-pro`)

## How to Use

1.  **Prepare your Data**: Create a CSV file with threat data. The file must include a header row with the following columns:
    `timestamp,threat_type,source_ip,destination_ip,severity,status,protocol,port,payload_size`

    **Example `threat_data.csv`:**
    ```csv
    timestamp,threat_type,source_ip,destination_ip,severity,status,protocol,port,payload_size
    2023-10-26T10:00:00Z,Malware,198.51.100.12,10.0.1.5,8,blocked,TCP,443,1204
    2023-10-26T10:05:15Z,Phishing,203.0.113.55,10.0.2.18,6,detected,TCP,80,850
    2023-10-26T11:20:30Z,DDoS,192.0.2.89,10.0.1.5,9,blocked,UDP,53,512
    2023-10-26T12:01:05Z,Intrusion,198.51.100.12,10.0.5.10,7,quarantined,TCP,22,200
    2023-10-26T13:30:00Z,Malware,203.0.113.101,10.0.2.18,4,detected,TCP,443,1500
    2023-10-27T09:15:00Z,Ransomware,192.0.2.210,10.0.8.2,10,blocked,TCP,445,2048
    2023-10-27T14:00:25Z,Malware,198.51.100.12,10.0.1.5,8,blocked,TCP,443,1250
    2023-10-28T08:00:00Z,Phishing,203.0.113.55,10.0.3.22,5,allowed,TCP,80,860
    ```

2.  **Upload the File**: Open the application and either drag and drop your CSV file onto the designated area or click to browse and select it from your computer.

3.  **Analyze the Dashboard**: Once the file is processed (which happens almost instantly), the dashboard will appear, displaying:
    - **AI-Powered Predictive Insights**: A structured report at the top with predictions and recommendations.
    - **Automated Threat Analysis**: A summary of key findings from the local data analysis.
    - **Visualizations**: Charts showing threats by type, status distribution, and trends over time.

## Privacy & Security

This application was built with a privacy-first approach.

- **Client-Side Processing**: The core logic of parsing the CSV and preparing data for the charts happens entirely in your web browser.
- **Anonymized Data for AI**: To generate predictive insights, the application does **not** send your raw data. Instead, it creates a high-level, statistical summary (e.g., total event count, distribution of threat types) and sends only this anonymized summary to the Gemini API. This ensures that no sensitive details from your file are ever transmitted over the network.
