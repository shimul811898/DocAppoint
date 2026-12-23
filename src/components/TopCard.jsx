
import AppoinmentCard from "@/components/AppoinmentCard";

export const dynamic = 'force-dynamic';

export const TopCard = async() => {
  let doctors = [];

  
    const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/doctors`, { cache: 'no-store' });
    doctors = await res.json();


  const topRated = doctors
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 3);

  return (
    <div>

      <section className="max-w-7xl mx-auto py-10 sm:py-14 lg:py-16 px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-3xl font-extrabold bg-gradient-to-r from-blue-600 via-indigo-500 to-cyan-500 bg-clip-text text-transparent drop-shadow-sm tracking-tight sm:text-4xl lg:text-5xl">
            Top Rated Doctors
          </h2>
          <p className="mt-3 sm:mt-4 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
            Meet our highest-rated specialists trusted by patients for exceptional care.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {topRated.map(doctor => (
            <AppoinmentCard key={doctor._id} allAppoint={doctor} />
          ))}
        </div>
      </section>
    </div>
  );
}
export default TopCard;