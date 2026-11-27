import { useNavigate } from 'react-router-dom';

export function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <section className="rounded-3xl bg-white font-serif min-h-[75vh] flex items-center justify-center py-8 px-4 shadow-sm border border-stone-200/80">
      <div className="w-full mx-auto">
        <div className="flex justify-center">
          <div className="w-full sm:w-10/12 md:w-8/12 text-center">
            <div
              className="bg-[url(https://cdn.21st.dev/assets/mirror/35/354f63f88b57aceea4536df0c0cff0c3592aa46fe887ff910751fefc12f3e76c.gif)] h-[250px] sm:h-[350px] md:h-[400px] bg-center bg-no-repeat bg-contain"
              aria-hidden="true"
            >
              <h1 className="text-center text-stone-900 text-6xl sm:text-7xl md:text-8xl pt-6 sm:pt-8 font-bold">
                404
              </h1>
            </div>

            <div className="-mt-[50px]">
              <h3 className="text-2xl text-stone-900 sm:text-3xl font-bold mb-4">
                Look like you&apos;re lost
              </h3>
              <p className="mb-6 text-stone-700 sm:mb-5 font-sans text-sm sm:text-base">
                The page you are looking for is not available!
              </p>

              <button
                type="button"
                onClick={() => navigate('/')}
                className="my-5 inline-flex items-center justify-center rounded-xl bg-emerald-600 px-6 py-3 font-sans text-sm font-semibold text-white shadow-sm hover:bg-emerald-700 transition-colors cursor-pointer"
              >
                Go to Home
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default NotFoundPage;
