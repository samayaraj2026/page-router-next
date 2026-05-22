import { useRouter } from 'next/navigation';

export default function BackButton(): React.ReactElement {
  const router = useRouter();

  return (
    <button 
      onClick={() => router.back()}
      className="mt-4 ml-10 px-4 py-2 bg-slate-500 font-semibold text-white cursor-pointer rounded-xl hover:bg-slate-700 transition"
    >
      Go Back
    </button>
  );
}
