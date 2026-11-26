import NavHomebar from "./NavHomebar";

function Homepage() {
  return (
    <div
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(26, 110, 143, 0.9),rgba(26, 110, 143, 0.7)), url('/blackKid.jpg')",
      }}
      className="h-screen w-full bg-cover bg-center bg-no-repeat"
    >
      <NavHomebar />
      <div className="flex flex-col gap-4 mt-16 p-9 ">
        <p className="text-blue-50 text-center text-5xl font-bold">
          Welcome to Your Student Portal!
        </p>
        <p className="text-blue-50 text-center text-2xl px-9 font-bold">
          Track your daily classes, view your recent grades, and check your
          upcoming assignments all in one simple place.
        </p>
      </div>
    </div>
  );
}

export default Homepage;
