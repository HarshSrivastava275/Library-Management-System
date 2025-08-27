import React, { useEffect, useState } from "react";
import { BookA } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { toggleReadBookPopup } from "../store/slices/popUpSlice";
import Header from "../layout/Header";
import { fetchUserBorrowedBooks } from "../store/slices/borrowSlice";
import { fetchAllBooks } from "../store/slices/bookSlice";
import ReadBookPopup from "../popups/ReadBookPopup";

const MyBorrowedBooks = () => {
  const dispatch = useDispatch();
  const { userBorrowedBooks } = useSelector((state) => state.borrow);
  const { books } = useSelector((state) => state.book);
  const isOpen = useSelector((state) => state.popup.readBookPopup);

  const [readBook, setReadBook] = useState({});
  const [filter, setFilter] = useState("returned");

  useEffect(() => {
    dispatch(fetchUserBorrowedBooks());
    dispatch(fetchAllBooks()); // ✅ make sure we have full book details
  }, [dispatch]);

  // ✅ Get borrowed book + full details from books slice
  const openReadPopup = (id) => {
    const borrowed = userBorrowedBooks.find((b) => b._id === id);

    if (borrowed) {
      const fullBook = books.find(
        (bk) => bk._id === borrowed.bookId || bk._id === borrowed._id
      );

      const normalizedBook = {
        title:
          fullBook?.title || borrowed.title || borrowed.bookTitle || "Untitled",
        author: fullBook?.author || borrowed.author || "Unknown Author",
        description:
          fullBook?.description ||
          borrowed.description ||
          "No description available",
      };

      setReadBook(normalizedBook);
      dispatch(toggleReadBookPopup());
    }
  };

  const formatDate = (timeStamp) => {
    if (!timeStamp) return "-";
    const date = new Date(timeStamp);
    const formattedDate = `${String(date.getDate()).padStart(2, "0")}-${String(
      date.getMonth() + 1
    ).padStart(2, "0")}-${date.getFullYear()}`;
    const formattedTime = `${String(date.getHours()).padStart(2, "0")}:${String(
      date.getMinutes()
    ).padStart(2, "0")}:${String(date.getSeconds()).padStart(2, "0")}`;
    return `${formattedDate} ${formattedTime}`;
  };

  const returnedBooks = userBorrowedBooks?.filter(
    (book) => book.returned === true || book.returned === "true"
  );
  const nonReturnedBooks = userBorrowedBooks?.filter(
    (book) => book.returned === false || book.returned === "false"
  );

  const booksToDisplay = filter === "returned" ? returnedBooks : nonReturnedBooks;

  return (
    <>
      <main className="relative flex-1 p-6 pt-28">
        <Header />
        <header className="flex flex-col gap-3 md:flex-row md:justify-between md:items-center">
          <h2 className="text-xl font-medium md:text-2xl md:font-semibold">
            Borrowed Books
          </h2>
        </header>

        {/* filter buttons */}
        <header className="flex flex-col gap-3 sm:flex-row md:items-center mt-4">
          <button
            className={`py-2 w-full sm:w-72 border-2 font-semibold ${
              filter === "returned"
                ? "bg-black text-white border-black"
                : "bg-gray-200 text-black border-gray-200 hover:bg-gray-300"
            }`}
            onClick={() => setFilter("returned")}
          >
            Returned Books
          </button>
          <button
            className={`py-2 w-full sm:w-72 border-2 font-semibold ${
              filter === "nonReturned"
                ? "bg-black text-white border-black"
                : "bg-gray-200 text-black border-gray-200 hover:bg-gray-300"
            }`}
            onClick={() => setFilter("nonReturned")}
          >
            NonReturned Books
          </button>
        </header>

        {/* table */}
        <div className="mt-6 overflow-auto bg-white rounded-md shadow-lg">
          {booksToDisplay && booksToDisplay.length > 0 ? (
            <table className="min-w-full border-collapse">
              <thead>
                <tr className="bg-gray-200">
                  <th className="px-4 py-2 text-left">ID</th>
                  <th className="px-4 py-2 text-left">Book Title</th>
                  <th className="px-4 py-2 text-left">Borrow Date</th>
                  <th className="px-4 py-2 text-left">Due Date</th>
                  <th className="px-4 py-2 text-left">Returned</th>
                  <th className="px-4 py-2 text-left">View</th>
                </tr>
              </thead>
              <tbody>
                {booksToDisplay.map((book, idx) => (
                  <tr key={book._id} className={idx % 2 === 0 ? "bg-gray-50" : ""}>
                    <td className="px-4 py-2">{idx + 1}</td>
                    <td className="px-4 py-2">
                      {book.title || book.bookTitle || "Untitled"}
                    </td>
                    <td className="px-4 py-2">{formatDate(book.borrowedDate)}</td>
                    <td className="px-4 py-2">{formatDate(book.dueDate)}</td>
                    <td className="px-4 py-2">{book.returned ? "Yes" : "No"}</td>
                    <td className="px-4 py-2">
                      <BookA
                        className="cursor-pointer"
                        onClick={() => openReadPopup(book._id)}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="p-6 text-center text-gray-500">
              No borrowed books found.
            </p>
          )}
        </div>
      </main>

      {/* ✅ Popup now shows full details */}
      {isOpen && <ReadBookPopup book={readBook} />}
    </>
  );
};

export default MyBorrowedBooks;
