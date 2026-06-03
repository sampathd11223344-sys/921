"use client";

import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import * as PricingCard from '@/components/ui/pricing-card';
import {
	CheckCircle2,
	Code2,
	Laptop,
	Server,
	ChevronRight,
	Sparkles,
} from 'lucide-react';
import { motion } from 'motion/react';

export function PricingSection() {
	const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

	const plans = [
		{
			icon: <Laptop className="size-4 text-emerald-500" />,
			description: 'Perfect for startups launching their initial MVP or high-converting product showcase.',
			name: 'Launchpad',
			price: '$1,499',
			original: '$1,899',
			period: '/project',
			variant: 'outline',
			features: [
				'Custom React & Tailwind Architecture',
				'Responsive Single-page layouts (SPA)',
				'Framer Motion smooth scroll-animations',
				'Vetted design tokens & typography rules',
				'SEO configuration & metadata setups',
				'High-velocity delivery (5-7 Workdays)',
				'1 Month post-launch infrastructure support',
			],
		},
		{
			icon: <Code2 className="size-4 text-indigo-500" />,
			description: 'Ideal for scaling SaaS companies requiring feature-rich dashboards & multi-page software layouts.',
			name: 'Growth',
			badge: 'Popular Stack',
			price: '$3,499',
			original: '$4,299',
			period: '/project',
			variant: 'default',
			features: [
				'Everything in Launchpad included',
				'Up to 10 highly interactive page routes',
				'Interactive charts (Recharts/D3 presets)',
				'Rich CMS templates (Sanity/Strapi)',
				'Frictionless third-party authentications',
				'Tailored content architectures & SEO silos',
				'Priority support squad (Slack channels)',
			],
		},
		{
			icon: <Server className="size-4 text-purple-500" />,
			name: 'Enterprise',
			description: 'Tailored for large scale enterprises needing elite multi-tenant platforms & micro-services.',
			price: '$7,999',
			original: '$9,999',
			period: '/project',
			variant: 'outline',
			features: [
				'Everything in Growth included',
				'Unlimited page routes & component designs',
				'Custom API proxy integrations',
				'Enterprise Identity (SSO / OAuth flows)',
				'Strict payload controls & secure setups',
				'Dedicated full-time lead principal designer',
				'High-availability DevOps architecture setup',
			],
		},
	];

	return (
		<section className="bg-transparent py-20 relative overflow-hidden" id="pricing">
			{/* Subtle dotted background patterns */}
			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-0 opacity-40 dark:opacity-20"
				style={{
					backgroundImage:
						'radial-gradient(var(--color-slate-200) 1px, transparent 1px)',
					backgroundSize: '20px 20px',
					maskImage:
						'radial-gradient(circle at 50% 30%, rgba(0,0,0,1), rgba(0,0,0,0))',
				}}
			/>

			<div className="container z-10 mx-auto max-w-5xl px-4">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
					viewport={{ once: true }}
					className="flex flex-col items-center justify-center max-w-[540px] mx-auto text-center mb-16"
				>
					<div className="flex justify-center mb-4">
						<span className="text-xs font-semibold bg-slate-100 dark:bg-zinc-800 text-slate-800 dark:text-neutral-200 uppercase tracking-widest py-1 px-4 rounded-full border border-slate-200 dark:border-zinc-700">
							Investment Plans
						</span>
					</div>

					<h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-neutral-50 leading-[1.25]">
						Simple, transparent <br />
						<span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-900 via-slate-700 to-slate-400 dark:from-neutral-100 dark:via-neutral-300 dark:to-neutral-500">
							talent & squad packages
						</span>
					</h2>
					<p className="mt-4 text-base text-muted-foreground">
						No hidden retainers. Invest in high-polished functional engineering on a fixed-bid project basis.
					</p>
				</motion.div>

				<div className="grid gap-8 md:grid-cols-3 items-stretch justify-center">
					{plans.map((plan) => {
						const isSelected = selectedPlan === plan.name;
						return (
							<PricingCard.Card 
								className={cn(
									"md:min-w-[260px] flex flex-col justify-between h-full bg-card relative",
									plan.badge && "border-slate-400 ring-2 ring-slate-800/10 shadow-2xl scale-[1.02] md:scale-[1.03] z-10"
								)} 
								key={plan.name}
							>
								<div>
									<PricingCard.Header className={cn(plan.badge && "bg-slate-50 dark:bg-zinc-900/80")}>
										<PricingCard.Plan>
											<PricingCard.PlanName>
												{plan.icon}
												<span className="text-slate-900 dark:text-neutral-50 font-bold">{plan.name}</span>
											</PricingCard.PlanName>
											{plan.badge && (
												<PricingCard.Badge>{plan.badge}</PricingCard.Badge>
											)}
										</PricingCard.Plan>
										<PricingCard.Price>
											<PricingCard.MainPrice>{plan.price}</PricingCard.MainPrice>
											<PricingCard.Period>{plan.period}</PricingCard.Period>
											{plan.original && (
												<PricingCard.OriginalPrice>
													{plan.original}
												</PricingCard.OriginalPrice>
											)}
										</PricingCard.Price>
										<Button
											variant={isSelected ? "secondary" : (plan.variant as any)}
											className={cn(
												'w-full font-bold cursor-pointer rounded-xl h-11 transition-all duration-300',
												isSelected && "bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border-emerald-200"
											)}
											onClick={() => setSelectedPlan(plan.name)}
										>
											{isSelected ? (
												<span className="flex items-center gap-1.5 justify-center text-xs">
													<Sparkles className="size-3.5 text-emerald-600 animate-spin" /> Selected Package
												</span>
											) : (
												"Secure Allocation"
											)}
										</Button>
									</PricingCard.Header>

									<PricingCard.Body>
										<PricingCard.Description>
											{plan.description}
										</PricingCard.Description>
										
										<div className="my-5">
											<PricingCard.Separator>Deliverables Included</PricingCard.Separator>
										</div>

										<PricingCard.List>
											{plan.features.map((item) => (
												<PricingCard.ListItem key={item}>
													<CheckCircle2
														className="text-slate-800 dark:text-neutral-200 h-4 w-4 shrink-0"
														aria-hidden="true"
													/>
													<span>{item}</span>
												</PricingCard.ListItem>
											))}
										</PricingCard.List>
									</PricingCard.Body>
								</div>
							</PricingCard.Card>
						);
					})}
				</div>

				{/* Selection Success Toast Indicator */}
				<div className="flex justify-center mt-12">
					{selectedPlan && (
						<motion.div
							initial={{ opacity: 0, y: 10 }}
							animate={{ opacity: 1, y: 0 }}
							className="flex items-center gap-3 bg-emerald-50 border border-emerald-200/60 text-emerald-800 rounded-full px-6 py-3 shadow-md"
						>
							<div className="bg-emerald-500 rounded-full p-1 text-white">
								<CheckCircle2 className="size-4" />
							</div>
							<span className="text-xs font-bold">
								You have allocated the <b className="uppercase">{selectedPlan}</b> package! Fill the form below to lock execution.
							</span>
						</motion.div>
					)}
				</div>
			</div>
		</section>
	);
}
