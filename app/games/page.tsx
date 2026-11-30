import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import DynamicGameWrapper from "@/components/DynamicGameWrapper";
import SocialButtons from "@/components/socialButtons/SocialButtons";
import "./games.css";

export const metadata: Metadata = {
    title: "Games | the Yale Rumpus",
    description: "Games brought to you with love from the Rumpus game department.",
};

export default function GamesPage() {
    return (
        <main className="games-page">
            <header className="games-header">
                <Link href="/" className="games-logo-link" aria-label="the Yale Rumpus home">
                    <Image
                        src="/rumpus-online-logo.png"
                        alt="the Yale Rumpus Logo"
                        width={541}
                        height={193}
                        className="games-logo"
                        priority
                    />
                </Link>
                <h1 className="games-title">G A M E S</h1>
                <p className="games-tagline">
                    brought to you with love from the Rumpus game department (we&apos;re hiring!)
                </p>
                <Link href="/" className="games-home-link">
                    ← back home
                </Link>
            </header>

            <article className="games-card">
                <div className="games-list">
                    <DynamicGameWrapper />
                </div>
            </article>

            <SocialButtons />
        </main>
    );
}
