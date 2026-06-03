import React from 'react';
import { cn } from '@/lib/utils';

export function Card({ className, ...props }: React.ComponentProps<'div'>) {
	return (
		<div
			className={cn(
				'bg-card relative w-full rounded-2xl transition-all duration-300 hover:shadow-2xl',
				'p-1.5 shadow-xl backdrop-blur-xl',
				'border border-slate-200 dark:border-zinc-800',
				className,
			)}
			{...props}
		/>
	);
}

export function Header({
	className,
	children,
	glassEffect = true,
	...props
}: React.ComponentProps<'div'> & {
	glassEffect?: boolean;
}) {
	return (
		<div
			className={cn(
				'bg-slate-50/80 dark:bg-zinc-900/50 relative mb-4 rounded-xl border border-slate-100 dark:border-zinc-800 p-5',
				className,
			)}
			{...props}
		>
			{/* Top glass gradient */}
			{glassEffect && (
				<div
					aria-hidden="true"
					className="absolute inset-x-0 top-0 h-48 rounded-[inherit] pointer-events-none"
					style={{
						background:
							'linear-gradient(180deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.03) 40%, rgba(0,0,0,0) 100%)',
					}}
				/>
			)}
			{children}
		</div>
	);
}

export function Plan({ className, ...props }: React.ComponentProps<'div'>) {
	return (
		<div
			className={cn('mb-6 flex items-center justify-between', className)}
			{...props}
		/>
	);
}

export function Description({ className, ...props }: React.ComponentProps<'p'>) {
	return (
		<p className={cn('text-muted-foreground text-xs leading-relaxed', className)} {...props} />
	);
}

export function PlanName({ className, ...props }: React.ComponentProps<'div'>) {
	return (
		<div
			className={cn(
				"text-slate-900 dark:text-neutral-50 flex items-center gap-2 text-sm font-bold [&_svg:not([class*='size-'])]:size-4",
				className,
			)}
			{...props}
		/>
	);
}

export function Badge({ className, ...props }: React.ComponentProps<'span'>) {
	return (
		<span
			className={cn(
				'border-slate-200 dark:border-zinc-700 text-slate-800 dark:text-neutral-200 bg-slate-100 dark:bg-zinc-800 rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider',
				className,
			)}
			{...props}
		/>
	);
}

export function Price({ className, ...props }: React.ComponentProps<'div'>) {
	return (
		<div className={cn('mb-3 flex items-end gap-1.5', className)} {...props} />
	);
}

export function MainPrice({ className, ...props }: React.ComponentProps<'span'>) {
	return (
		<span
			className={cn('text-3xl font-extrabold tracking-tight text-slate-900 dark:text-neutral-50', className)}
			{...props}
		/>
	);
}

export function Period({ className, ...props }: React.ComponentProps<'span'>) {
	return (
		<span
			className={cn('text-muted-foreground pb-1 text-xs font-semibold', className)}
			{...props}
		/>
	);
}

export function OriginalPrice({ className, ...props }: React.ComponentProps<'span'>) {
	return (
		<span
			className={cn(
				'text-slate-400 dark:text-zinc-500 mr-1 ml-auto text-sm line-through font-medium',
				className,
			)}
			{...props}
		/>
	);
}

export function Body({ className, ...props }: React.ComponentProps<'div'>) {
	return <div className={cn('space-y-6 p-4', className)} {...props} />;
}

export function List({ className, ...props }: React.ComponentProps<'ul'>) {
	return <ul className={cn('space-y-3', className)} {...props} />;
}

export function ListItem({ className, ...props }: React.ComponentProps<'li'>) {
	return (
		<li
			className={cn(
				'text-slate-600 dark:text-neutral-400 flex items-start gap-3 text-xs font-medium leading-normal',
				className,
			)}
			{...props}
		/>
	);
}

export function Separator({
	children = 'Upgrade to access',
	className,
	...props
}: React.ComponentProps<'div'> & {
	children?: string;
	className?: string;
}) {
	return (
		<div
			className={cn(
				'text-slate-400 dark:text-zinc-650 flex items-center gap-3 text-xs',
				className,
			)}
			{...props}
		>
			<span className="bg-slate-200 dark:bg-zinc-800 h-[1px] flex-1" />
			<span className="text-muted-foreground shrink-0 font-medium text-[10px] uppercase tracking-wider">{children}</span>
			<span className="bg-slate-200 dark:bg-zinc-800 h-[1px] flex-1" />
		</div>
	);
}
