import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/hooks/use-auth';
import { Link, useNavigate } from 'react-router-dom';
import { Github, LockKeyhole, ShieldCheck } from 'lucide-react';
import SeoHead from '@/components/SeoHead';
import { PAGE_SEO } from '@/lib/seo';
import { getApiBaseUrl } from '@/lib/auth';
import SiteLogo from '@/components/SiteLogo';

const Login = () => {
	const { login, signup, completeSocialLogin } = useAuth();
	const navigate = useNavigate();
	const [mode, setMode] = useState<'login' | 'signup'>('login');
	const [name, setName] = useState('');
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [confirmation, setConfirmation] = useState('');
	const [error, setError] = useState<string | null>(null);
	const [submitting, setSubmitting] = useState(false);
	const apiBase = getApiBaseUrl();

	useEffect(() => {
		const params = new URLSearchParams(window.location.search);
		if (params.get('social') === 'error') {
			setError('Social sign-in could not be completed. Please try again.');
			window.history.replaceState({}, '', '/login');
			return;
		}
		const code = params.get('code');
		if (!code) return;
		window.history.replaceState({}, '', '/login');
		setSubmitting(true);
		void completeSocialLogin(code)
			.then(() => navigate('/dashboard', { replace: true }))
			.catch((reason: Error) => setError(reason.message))
			.finally(() => setSubmitting(false));
	}, [completeSocialLogin, navigate]);

	const onSubmit = async (event: React.FormEvent) => {
		event.preventDefault();
		setError(null);
		setSubmitting(true);
		try {
			if (mode === 'login') await login(email, password);
			else await signup(name, email, password, confirmation);
			navigate('/dashboard');
		} catch (reason) {
			setError(reason instanceof Error ? reason.message : 'Sign-in failed.');
		} finally {
			setSubmitting(false);
		}
	};

	return (
		<div className="min-h-screen bg-[#090f1a]">
			<SeoHead {...PAGE_SEO.login} noindex />
			<header className="site-container flex h-20 items-center justify-between">
				<Link to="/" aria-label="A TECH home"><SiteLogo textClassName="text-xl font-semibold" /></Link>
				<Link to="/contact" className="text-sm font-medium text-muted-foreground hover:text-foreground">Need help?</Link>
			</header>
			<main className="site-container grid min-h-[calc(100vh-5rem)] items-center gap-12 py-12 lg:grid-cols-[0.9fr_1.1fr]">
				<section className="hidden lg:block">
					<p className="eyebrow mb-5">Customer workspace</p>
					<h1 className="max-w-xl text-5xl font-semibold leading-[1.05] tracking-[-0.045em]">Your projects and feedback, in one secure place.</h1>
					<div className="mt-10 grid max-w-lg gap-5">
						{['Passwords are verified securely on the server', 'Access expires automatically after seven days', 'Your saved projects stay linked to your account'].map((item) => (
							<div key={item} className="flex items-center gap-3 text-foreground/80"><ShieldCheck className="h-5 w-5 text-secondary" /><span>{item}</span></div>
						))}
					</div>
				</section>

				<section className="mx-auto w-full max-w-xl rounded-[2rem] border border-white/10 bg-card/75 p-6 shadow-2xl shadow-black/25 backdrop-blur md:p-10" aria-labelledby="portal-heading">
					<div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/15 text-primary"><LockKeyhole className="h-6 w-6" /></div>
					<h2 id="portal-heading" className="mt-6 text-3xl font-semibold">{mode === 'login' ? 'Welcome back' : 'Create your account'}</h2>
					<p className="mt-2 text-muted-foreground">{mode === 'login' ? 'Sign in to your A TECH customer workspace.' : 'Use your business email to create a secure workspace.'}</p>

					<div className="mt-7 grid grid-cols-2 rounded-full border border-white/10 bg-background/50 p-1" role="tablist" aria-label="Account action">
						{(['login', 'signup'] as const).map((item) => (
							<button key={item} type="button" role="tab" aria-selected={mode === item} onClick={() => { setMode(item); setError(null); }} className={`rounded-full px-4 py-2.5 text-sm font-semibold transition-colors ${mode === item ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'}`}>
								{item === 'login' ? 'Sign in' : 'Create account'}
							</button>
						))}
					</div>

					{error && <div role="alert" className="mt-5 rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">{error}</div>}
					<form className="mt-6 space-y-4" onSubmit={onSubmit}>
						{mode === 'signup' && <Field label="Full name"><Input autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} required /></Field>}
						<Field label="Email address"><Input type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required /></Field>
						<Field label="Password" hint={mode === 'signup' ? 'At least 10 characters with uppercase, lowercase, and a number.' : undefined}>
							<Input type="password" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} value={password} onChange={(event) => setPassword(event.target.value)} minLength={mode === 'signup' ? 10 : undefined} required />
						</Field>
						{mode === 'signup' && <Field label="Confirm password"><Input type="password" autoComplete="new-password" value={confirmation} onChange={(event) => setConfirmation(event.target.value)} required /></Field>}
						<Button type="submit" disabled={submitting} className="h-12 w-full rounded-full font-semibold">{submitting ? 'Securing your session…' : mode === 'login' ? 'Sign in securely' : 'Create secure account'}</Button>
					</form>

					{apiBase && <>
						<div className="my-6 flex items-center gap-3 text-xs uppercase tracking-[0.14em] text-muted-foreground"><span className="h-px flex-1 bg-white/10" />or continue with<span className="h-px flex-1 bg-white/10" /></div>
						<div className="grid gap-3 sm:grid-cols-2">
							<SocialLink href={`${apiBase}/auth/google/redirect`} label="Google"><GoogleIcon /></SocialLink>
							<SocialLink href={`${apiBase}/auth/github/redirect`} label="GitHub"><Github className="h-4 w-4" /></SocialLink>
						</div>
					</>}
				</section>
			</main>
		</div>
	);
};

const Field = ({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) => <label className="block"><span className="mb-2 block text-sm font-medium">{label}</span>{children}{hint && <span className="mt-2 block text-xs leading-5 text-muted-foreground">{hint}</span>}</label>;
const SocialLink = ({ href, label, children }: { href: string; label: string; children: React.ReactNode }) => <a href={href} className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/15 text-sm font-semibold transition-colors hover:bg-white/5">{children}{label}</a>;
const GoogleIcon = () => <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true"><path fill="#4285F4" d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.9h5.4a4.7 4.7 0 0 1-2 3v2.5h3.3c1.9-1.8 2.9-4.4 2.9-7.4Z"/><path fill="#34A853" d="M12 22c2.7 0 5-.9 6.7-2.4l-3.3-2.5c-.9.6-2.1 1-3.4 1a5.9 5.9 0 0 1-5.5-4.1H3.1v2.6A10 10 0 0 0 12 22Z"/><path fill="#FBBC05" d="M6.5 14a6 6 0 0 1 0-3.9V7.4H3.1a10 10 0 0 0 0 9.2L6.5 14Z"/><path fill="#EA4335" d="M12 6a5.4 5.4 0 0 1 3.8 1.5l2.9-2.8A9.7 9.7 0 0 0 12 2a10 10 0 0 0-8.9 5.4L6.5 10A5.9 5.9 0 0 1 12 6Z"/></svg>;

export default Login;
