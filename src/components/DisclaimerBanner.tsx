import React from 'react';
import { Info } from 'lucide-react';

export const DISCLAIMER =
  'Banga Sena is an independent election simulation and civic education platform. It is not affiliated with, endorsed by or operated by the Election Commission of India, the Government of India, the Government of West Bengal or any political party. Historical information is presented for informational purposes. Simulated election results, political appointments and government formations are hypothetical and do not represent actual election results or forecasts.';

export const DisclaimerBanner: React.FC = () => (
  <aside className="mx-4 mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-950" role="note" aria-label="Platform disclaimer">
    <div className="flex items-start gap-2">
      <Info className="mt-0.5 h-4 w-4 shrink-0" />
      <p><strong>Fictional simulation notice:</strong> {DISCLAIMER}</p>
    </div>
  </aside>
);
