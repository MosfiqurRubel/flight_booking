import ThemeToggle from "@/components/ThemeToggle";
import Navbar from "@/components/Navbar";
import BookingForm from "@/components/BookingForm";
import BookingList from "@/components/BookingList";

const Home = () => {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <ThemeToggle />
      <Navbar />
      <BookingForm />
      <BookingList />
    </div>
  );
};

export default Home;
