import { useEffect } from 'react';
import { getApiBaseUrl } from '@/lib/auth';

const CmsGate = () => {
	useEffect(() => {
		const apiBase = getApiBaseUrl() || 'https://admin.atechleb.com';
		window.location.replace(`${apiBase}/admin`);
	}, []);

	return <div className="flex min-h-screen items-center justify-center bg-background text-muted-foreground">Opening the secure admin workspace…</div>;
};

export default CmsGate;
