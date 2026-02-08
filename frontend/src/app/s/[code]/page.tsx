import { redirect } from 'next/navigation';

interface Props {
    params: Promise<{ code: string }> | { code: string };
}

export default async function RedirectPage({ params }: Props) {
    // Params'ın çözülmesini bekliyoruz (Next.js 15 uyumu için)
    const resolvedParams = await params;
    const code = resolvedParams.code;

    if (code) {
        // Backend'e yönlendiriyoruz
        redirect(`http://localhost:8080/api/v1/${code}`);
    }

    return (
        <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">
            <p className="animate-pulse">Yönlendiriliyorsunuz...</p>
        </div>
    );
}