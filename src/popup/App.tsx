
import React, { useEffect, useState } from 'react';

export default function App() {
  const [data, setData] = useState<any>({});

  useEffect(() => {
    chrome.storage.local.get('zoho_data', r => setData(r.zoho_data || {}));
  }, []);

  return (
    <div className="p-4 text-sm">
      <h1 className="font-bold mb-2">Zoho CRM Extractor</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}
