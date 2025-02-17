// pages/index.tsx

import dynamic from 'next/dynamic';

// Dynamically import the AdminPanel with SSR disabled (because it uses `document`)
const AdminPanel = dynamic(() => import('../components/AdminPanel'), { ssr: false });

export default function IndexPage() {
  return <AdminPanel />;
}
