import { Web3HeroAnimated } from "@/components/ui/animated-web3-landing-page";
import { Header } from "@/components/ui/header-1";
import { Testimonials } from "@/components/ui/testimonials-section";
import { PricingSection } from "@/components/ui/pricing-section";
import { ContactPage } from "@/components/ui/contact-page";
import { Footer } from "@/components/ui/footer-section";
import { HeroWave } from "@/components/ui/dynamic-wave-canvas-background";

export default function DemoOne() {
	return (
		<div className="flex min-h-screen w-full flex-col bg-background text-foreground antialiased selection:bg-rose-500/30 dark relative overflow-x-hidden">
			{/* Persistent Ambient Wave Shader Background */}
			<div className="fixed inset-0 -z-50 pointer-events-none opacity-45 bg-[#030305]">
				<HeroWave />
			</div>

			<Header />
			<main className="grow relative z-10">
				<Web3HeroAnimated />
				<Testimonials />
				<PricingSection />
				<ContactPage />
			</main>
			<Footer />
		</div>
	);
}
