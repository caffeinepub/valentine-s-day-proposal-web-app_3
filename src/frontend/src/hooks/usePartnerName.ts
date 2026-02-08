import { useState, useEffect, useMemo } from 'react';

export function usePartnerName(defaultName: string) {
  const [partnerName, setPartnerName] = useState(defaultName);

  useEffect(() => {
    // Check URL query parameter for name override
    const params = new URLSearchParams(window.location.search);
    const nameParam = params.get('name');
    if (nameParam) {
      setPartnerName(nameParam);
    }
  }, []);

  const shareUrl = useMemo(() => {
    const url = new URL(window.location.href);
    url.searchParams.set('name', partnerName);
    return url.toString();
  }, [partnerName]);

  return { partnerName, setPartnerName, shareUrl };
}
