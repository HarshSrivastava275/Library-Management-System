import React, { useEffect, useState } from "react";
import logo_with_title from "../assets/logo-with-title-black.png";
import returnIcon from "../assets/redo.png";
import browseIcon from "../assets/pointing.png";
import bookIcon from "../assets/book-square.png";
import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  LineElement,
  PointElement,
  ArcElement,
} from "chart.js";
import logo from "../assets/black-logo.png";
import { useSelector } from "react-redux";
import Header from "../layout/Header";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  LineElement,
  PointElement,
  ArcElement
);

const UserDashboard = () => {
  const { userBorrowedBooks } = useSelector((state) => state.borrow);

  const [totalBorrowedBooks, setTotalBorrowedBooks] = useState(0);
  const [totalReturnedBooks, setTotalReturnedBooks] = useState(0);

  useEffect(() => {
    let borrowed = userBorrowedBooks.filter((book) => !book.returned);
    let returned = userBorrowedBooks.filter((book) => book.returned);
    setTotalBorrowedBooks(borrowed.length);
    setTotalReturnedBooks(returned.length);
  }, [userBorrowedBooks]);

  const data = {
    labels: ["Borrowed", "Returned"],
    datasets: [
      {
        data: [totalBorrowedBooks, totalReturnedBooks],
        backgroundColor: ["#3D3E3E", "#151619"],
        hoverOffset: 10,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          font: { size: 14 },
        },
      },
    },
  };

  return (
    <main className="relative flex-1 p-6 pt-28 bg-gray-50 min-h-screen">
      <Header />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Left Content */}
        <div className="col-span-2 flex flex-col gap-6">
          {/* Borrow/Return Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="flex items-center gap-4 bg-white p-6 rounded-xl shadow hover:shadow-md transition">
              <img src={bookIcon} alt="Book" className="w-10 h-10" />
              <p className="text-lg font-semibold">Your Borrowed Books</p>
            </div>
            <div className="flex items-center gap-4 bg-white p-6 rounded-xl shadow hover:shadow-md transition">
              <img src={returnIcon} alt="Return" className="w-10 h-10" />
              <p className="text-lg font-semibold">Your Returned Books</p>
            </div>
          </div>

          {/* Browse Inventory */}
          <div className="flex items-center justify-between bg-white p-6 rounded-xl shadow hover:shadow-md transition">
            <div className="flex items-center gap-4">
              <img src={browseIcon} alt="Browse" className="w-10 h-10" />
              <p className="text-lg font-semibold">Browse Book Inventory</p>
            </div>
            <img
              src={logo_with_title}
              alt="logo"
              className="hidden md:block h-12"
            />
          </div>

          {/* Quote Box */}
          <div className="bg-white p-8 text-center rounded-2xl shadow-lg relative">
            <h4 className="text-xl italic font-medium text-gray-800">
              "A room without books is like a body without a soul."
            </h4>
            <p className="text-gray-600 text-sm mt-4">~ Cicero</p>
          </div>
        </div>

        {/* Right Content (Chart + Legend) */}
        <div className="flex flex-col gap-6">
          {/* Pie Chart */}
          <div className="bg-white p-6 rounded-xl shadow flex items-center justify-center">
            <div className="w-full h-[400px]">
              <Pie data={data} options={options} />
            </div>
          </div>

          {/* Legend Card */}
          <div className="flex items-center p-6 gap-6 bg-white rounded-xl shadow">
            <img src={logo} alt="logo" className="h-12" />
            <span className="w-[2px] bg-black h-16"></span>
            <div className="flex flex-col gap-3">
              <p className="flex items-center gap-2">
                <span className="w-4 h-4 rounded-full bg-[#3D3E3E]"></span>
                Borrowed Books
              </p>
              <p className="flex items-center gap-2">
                <span className="w-4 h-4 rounded-full bg-[#151619]"></span>
                Returned Books
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default UserDashboard;
