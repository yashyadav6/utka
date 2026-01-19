import '../styles/globals.css';
import { Footer } from '../components/footer';

export const metadata = {
    title: {
        template: '%s | PW',
        default: 'PW - courses'
    }
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <head>
                <link rel="icon" href="/favicon.svg" sizes="any" />
            </head>
            <body className="antialiased text-slate-900 bg-slate-50">
                <div className="min-h-screen px-6 bg-[radial-gradient(circle_at_top,_#fde68a_0%,_#fef3c7_35%,_#f8fafc_70%)] sm:px-12">
                    <div className="flex flex-col w-full max-w-4xl mx-auto">
                        <main className="pt-16 pb-12 sm:pt-20">{children}</main>
                        <Footer />
                    </div>
                </div>
            </body>
        </html>
    );
}
