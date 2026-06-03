'use client';
import React from 'react';
import { cn } from '@/lib/utils';
import {
	Check,
	Copy,
	Mail,
	MapPin,
	Phone,
	Github,
	Twitter,
	Linkedin,
	Instagram,
} from 'lucide-react';
import { Button, type ButtonProps } from '@/components/ui/button';

// Making GithubIcon, etc. aliases to prevent any compilation issues with lucide-react exports
const GithubIcon = Github;
const TwitterIcon = Twitter;
const LinkedinIcon = Linkedin;
const InstagramIcon = Instagram;

const APP_EMAIL = 'support@efferd.com';
const APP_PHONE = '+1 (415) 350-1090';
const APP_PHONE_2 = '+91 80 4920 1800';

export function ContactPage() {
	const socialLinks = [
		{
			icon: GithubIcon,
			href: 'https://github.com/efferd',
			label: 'GitHub',
		},
		{
			icon: TwitterIcon,
			href: 'https://twitter.com/efferd',
			label: 'Twitter',
		},
		{
			icon: LinkedinIcon,
			href: 'https://linkedin.com/company/efferd',
			label: 'LinkedIn',
		},
		{
			icon: InstagramIcon,
			href: 'https://instagram.com/efferd_hq',
			label: 'Instagram',
		},
	];

	return (
		<section className="relative w-full max-w-5xl mx-auto px-4 py-20 bg-transparent" id="contact">
			<div className="relative border-x border-slate-200/60 dark:border-zinc-800/60 rounded-3xl overflow-hidden bg-card/85 backdrop-blur-xl shadow-sm border">
				{/* Ambient Glows */}
				<div
					aria-hidden
					className="absolute inset-x-0 top-0 pointer-events-none h-96 overflow-hidden -z-10"
				>
					<div className="bg-[radial-gradient(35%_50%_at_50%_0%,rgba(0,0,0,0.03),transparent)] dark:bg-[radial-gradient(35%_50%_at_50%_0%,rgba(255,255,255,0.015),transparent)] absolute inset-0" />
				</div>

				<div className="flex flex-col justify-center px-8 md:px-10 pt-16 pb-12">
					<div className="flex mb-4">
						<span className="text-xs font-semibold bg-slate-100 dark:bg-zinc-800 text-slate-800 dark:text-neutral-200 uppercase tracking-widest py-1 px-4 rounded-full border border-slate-200 dark:border-zinc-700">
							Contact Channel
						</span>
					</div>
					<h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-neutral-50 mb-3">
						Get in touch
					</h1>
					<p className="text-muted-foreground text-sm font-normal max-w-lg leading-relaxed">
						Connect with the Global Support and Onboarding division at Efferd Inc. We represent world-class talent and respond within 1 business day.
					</p>
				</div>

				<BorderSeparator />

				<div className="grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200/60 dark:divide-zinc-800/60">
					<Box
						icon={Mail}
						title="Email"
						description="Shoot us an email. We offer active service mapping and candidate briefings."
					>
						<div className="flex items-center gap-x-2.5 min-w-0">
							<a
								href={`mailto:${APP_EMAIL}`}
								className="font-mono text-sm font-semibold tracking-tight hover:underline text-slate-900 dark:text-neutral-100 truncate"
							>
								{APP_EMAIL}
							</a>
							<CopyButton className="size-8 shrink-0 bg-slate-50 border border-slate-200/60 hover:bg-slate-100" test={APP_EMAIL} />
						</div>
					</Box>
					<Box
						icon={MapPin}
						title="Offices"
						description="Bengaluru: Prestige Trade Tower, Palace Rd.<br />US HQ: 100 Pine St, San Francisco, CA."
					>
						<span className="text-xs font-semibold text-slate-800 dark:text-neutral-200 font-sans leading-relaxed">
							Prestige Trade Tower, Palace Rd, Bengaluru &amp; Suite 1250 Pine St, San Francisco
						</span>
					</Box>
					<Box
						icon={Phone}
						title="Phone"
						description="We are available Mon-Fri, 9am - 6pm (IST &amp; PST)."
					>
						<div className="space-y-2 w-full">
							<div className="flex items-center justify-between gap-x-2">
								<a
									href={`tel:${APP_PHONE}`}
									className="font-mono text-xs font-semibold tracking-tight hover:underline text-slate-800 dark:text-neutral-100"
								>
									US: {APP_PHONE}
								</a>
								<CopyButton className="size-7 bg-slate-50 border border-slate-200/60 hover:bg-slate-100" test={APP_PHONE} />
							</div>
							<div className="flex items-center justify-between gap-x-2 border-t border-slate-100 dark:border-zinc-900 pt-2">
								<a
									href={`tel:${APP_PHONE_2}`}
									className="font-mono text-xs font-semibold tracking-tight hover:underline text-slate-800 dark:text-neutral-100"
								>
									IN: {APP_PHONE_2}
								</a>
								<CopyButton className="size-7 bg-slate-50 border border-slate-200/60 hover:bg-slate-100" test={APP_PHONE_2} />
							</div>
						</div>
					</Box>
				</div>

				<BorderSeparator />

				<div className="relative flex h-full min-h-[280px] items-center justify-center p-8 bg-slate-50/30 dark:bg-zinc-950/20">
					<div
						className={cn(
							'absolute inset-0 size-full pointer-events-none opacity-40 dark:opacity-20',
							'bg-[radial-gradient(var(--color-slate-300)_1px,transparent_1px)]',
							'bg-[size:24px_24px]',
							'[mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]',
						)}
					/>

					<div className="relative z-10 space-y-6 text-center max-w-md">
						<h2 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-neutral-50">
							Find us online
						</h2>
						<div className="flex flex-wrap items-center justify-center gap-3">
							{socialLinks.map((link) => (
								<a
									key={link.label}
									href={link.href}
									target="_blank"
									rel="noopener noreferrer"
									className="bg-white dark:bg-zinc-900 hover:bg-slate-50 dark:hover:bg-zinc-800 flex items-center gap-x-2 rounded-full border border-slate-200 dark:border-zinc-800 px-4 py-2 shadow-sm transition-all duration-300 hover:-translate-y-0.5"
								>
									<link.icon className="size-4 text-slate-600 dark:text-neutral-400" />
									<span className="font-semibold text-xs tracking-wide text-slate-800 dark:text-neutral-100">
										{link.label}
									</span>
								</a>
							))}
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}

function BorderSeparator() {
	return <div className="w-full h-px border-b border-slate-200/60 dark:border-zinc-800/60" />;
}

type ContactBox = React.ComponentProps<'div'> & {
	icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
	title: string;
	description: string;
};

function Box({
	title,
	description,
	className,
	children,
	...props
}: ContactBox) {
	return (
		<div
			className={cn(
				'flex flex-col justify-between bg-card',
				className,
			)}
		>
			<div className="bg-slate-50/50 dark:bg-zinc-900/10 flex items-center gap-x-2.5 border-b border-slate-200/60 dark:border-zinc-800/60 p-5">
				<props.icon className="text-slate-800 dark:text-neutral-300 size-5" strokeWidth={2} />
				<h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-neutral-150">
					{title}
				</h2>
			</div>
			<div className="flex items-center p-6 py-10 min-h-[100px] w-full">{children}</div>
			<div className="border-t border-slate-100 dark:border-zinc-800/30 p-5 bg-slate-50/20">
				<p className="text-muted-foreground text-[11px] font-medium leading-relaxed" dangerouslySetInnerHTML={{ __html: description }} />
			</div>
		</div>
	);
}

type CopyButtonProps = React.ComponentPropsWithoutRef<typeof Button> & {
	test: string;
};

function CopyButton({
	className,
	variant = 'ghost',
	size = 'icon',
	test,
	...props
}: CopyButtonProps) {
	const [copied, setCopied] = React.useState<boolean>(false);

	const handleCopy = async () => {
		try {
			await navigator.clipboard.writeText(test);
			setCopied(true);
			setTimeout(() => setCopied(false), 1500);
		} catch (err) {
			console.error('Failed to copy text: ', err);
		}
	};

	return (
		<Button
			variant={variant}
			size={size}
			className={cn('disabled:opacity-100 relative overflow-hidden', className)}
			onClick={handleCopy}
			aria-label={copied ? 'Copied' : 'Copy to clipboard'}
			disabled={copied || props.disabled}
			{...props}
		>
			<span
				className={cn(
					'absolute transition-transform duration-300 flex items-center justify-center inset-0',
					copied ? 'scale-100 opacity-100' : 'scale-0 opacity-0',
				)}
			>
				<Check className="size-3.5 stroke-emerald-500" aria-hidden="true" />
			</span>
			<span
				className={cn(
					'absolute transition-transform duration-300 flex items-center justify-center inset-0',
					copied ? 'scale-0 opacity-0' : 'scale-100 opacity-100',
				)}
			>
				<Copy aria-hidden="true" className="size-3.5 text-slate-500" />
			</span>
		</Button>
	);
}
