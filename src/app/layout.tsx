import type {Metadata} from "next";
import {Geist, Geist_Mono} from "next/font/google";
import "./globals.css";
import {ClerkProvider} from "@clerk/nextjs";
import {AuthProvider} from "@/components/providers/AuthProvider";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

// Removed invalid GeistSans import and usage

export const metadata: Metadata = {
  metadataBase: new URL('https://weaave.minianon.in'),
  title: 'Weaave | Visual AI Workflow Builder',
  description: 'Build, connect and run visual AI workflows with a node-based canvas for creative automation and AI models.',
  authors: [{ name: 'Tushar Bhardwaj', url: 'https://minianon.in/' }],
  openGraph: { title: 'Weaave | Visual AI Workflow Builder', description: 'Build, connect and run visual AI workflows with a node-based canvas for creative automation and AI models.', url: 'https://weaave.minianon.in/', type: 'website' },
  twitter: { card: 'summary', title: 'Weaave | Visual AI Workflow Builder', description: 'Build, connect and run visual AI workflows with a node-based canvas for creative automation and AI models.', creator: '@minianondev' },
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<ClerkProvider>
			<html lang="en">
				<body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
					<AuthProvider>{children}</AuthProvider>
				</body>
			</html>
		</ClerkProvider>
	);
}
