import React, { useEffect, useState } from 'react';
import icon1book from '../../Assets/images/Icons/Read.png';
import icon2book from '../../Assets/images/Icons/Download.png';
import defaultImage from '../../Assets/Images/BookStatic.png';

import {
  Getbook_masterFront,
  GetBookDetails,
  GetIslamicBookCollection,
  PageGetgetauthor,
} from '@/services/Manage_services';
import { toast } from 'react-toastify';

// Base URL for the admin panel where files are hosted
const ADMIN_BASE_URL = 'https://admin.razvidaruliftabareilly.com';

type Book = {
  mid: number;
  Title: string;
  author_name: string;
  UrduName: string;
  thumbnail: string;
  FileURL?: string;
  Language?: string;
  Created_By?: string;
  BookCategory?: string;
  TotalNoofPages?: number;
  description?: string;
};

declare global {
  interface Window {
    webkitSpeechRecognition: any;
    showSaveFilePicker: any;
    URL: any;
  }
}


type BookContProps = {
  mid?: number;
  lang?: string;
};
const BookCont: React.FC<BookContProps> = ({ mid, lang }) => {
  const [BookCollection, setBookCollection] = useState<Book[]>([]);
  const [bookDetails, setBookDetails] = useState<Book | null>(null);
  const [isBookDetailsVisible, setIsBookDetailsVisible] = useState(false);
  const [selectedTab, setSelectedTab] = useState<string | number>('All');
  const [BookMaster, SetBookMaster] = useState<
    { MID: number; BookCategory: string,BookCategory_Urdu: string }[]
  >([]);
  const [AuthorMaster, SetAuthorMaster] = useState<
    { Mid: number; Name: string;UrduName:string }[]
  >([]);
  const [searchText, setSearchText] = useState('');
  const [selectedType, setSelectedType] = useState<'Category' | 'Author'>(
    'Category'
  );
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const booksPerPage = 6;

  // Fetch data based on selected type (Author or Category)
  useEffect(() => {
    if (selectedType === 'Author') {
      fatchAuthormaster();
    } else {
      FatchBookMaster();
    }
  }, [selectedType]);

  // Initial fetch for the "All" tab when the component mounts
  useEffect(() => {
    fetchLatestIslamicBooks('All', selectedType);
  }, []);

  const fatchAuthormaster = async () => {
    try {
      const response = await PageGetgetauthor();
      if (response?.statusCode === 200) {
        SetAuthorMaster(response.data);
      } else {
        toast.error('مصنفین کو حاصل کرنے میں ناکامی۔'); // Failed to fetch authors.
      }
    } catch (error) {
      console.error('Error fetching authors:', error);
      toast.error('مصنفین کو حاصل کرنے میں خرابی۔'); // Error fetching authors.
    }
  };

  const FatchBookMaster = async () => {
    try {
      const response = await Getbook_masterFront();
      if (response?.statusCode === 200) {
        SetBookMaster(response.data);
      } else {
        toast.error('کتاب کی اقسام کو حاصل کرنے میں ناکامی۔'); // Failed to fetch book categories.
      }
    } catch (error) {
      console.error('Error fetching book categories:', error);
      toast.error('کتاب کی اقسام کو حاصل کرنے میں خرابی۔'); // Error fetching book categories.
    }
  };

  const fetchLatestIslamicBooks = async (
    Book_Name: string | number,
    selectedType: string
  ): Promise<void> => {
    try {
      const bookNameString = String(Book_Name);
      const response = await GetIslamicBookCollection(bookNameString, selectedType);
      if (response?.statusCode === 200) {
        setBookCollection(response.data);
        setIsBookDetailsVisible(false);
      } else {
        toast.error('کتابوں کا مجموعہ حاصل کرنے میں ناکامی۔'); // Failed to fetch book collection.
      }
    } catch (error) {
      console.error('Error fetching book collection:', error);
      toast.error('کتابوں کا مجموعہ حاصل کرنے میں خرابی۔'); // Error fetching book collection.
    }
  };

  const handleBookClick = async (bookId: number) => {
    try {
      const response = await GetBookDetails(bookId);
      if (response?.statusCode === 200) {
        setBookDetails(response.data[0]);
        setIsBookDetailsVisible(true);
      } else {
        toast.error('کتاب کی تفصیلات حاصل کرنے میں ناکامی۔'); // Failed to fetch book details.
      }
    } catch (error) {
      console.error('Error fetching book details:', error);
      toast.error('کتاب کی تفصیلات حاصل کرنے میں خرابی۔'); // Error fetching book details.
    }
  };

  const handleTabClick = async (Mid: string | number) => {
    setSelectedTab(Mid);
    await fetchLatestIslamicBooks(Mid, selectedType);
    setCurrentPage(1);
    setSearchText('');
    setIsMobileMenuOpen(false);
  };

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    e.currentTarget.src = defaultImage.src;
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const filteredBooks = BookCollection.filter(
    (book) =>
      book.Title.toLowerCase().includes(searchText.toLowerCase()) ||
      book.author_name.toLowerCase().includes(searchText.toLowerCase())
  );

  const startListening = () => {
    if (!('webkitSpeechRecognition' in window)) {
      toast.error('اس براؤزر میں آواز کی شناخت کی سہولت موجود نہیں ہے۔'); // Speech Recognition not supported in this browser
      return;
    }

    const recognition = new window.webkitSpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setSearchText(transcript);
      setCurrentPage(1);
    };

    recognition.onerror = (event: any) => {
      toast.error('آواز کی شناخت میں خرابی: ' + event.error); // Speech recognition error
    };

    recognition.start();
  };


  const getLanguageName = (language?: string): string => {
    if (language === "Urdu") {
      return "اردو";
    } else if (language === "English") {
      return "انگریزی";
    } else {
      return "نامعلوم";
    }
  };

  const getBookTitleName = (title?: string): string => {
    switch (title) {
      case "Tarbiyat e Lauh o Qalam":
        return "تربیتِ لوح و قلم";
      default:
        return title || "";
    }
  };

  const getUrduNumber = (number: number) => {
    const urduNumbers = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
    return String(number)
      .split('')
      .map((digit) => urduNumbers[Number(digit)])
      .join('');
  };

  const indexOfLastBook = currentPage * booksPerPage;
  const indexOfFirstBook = indexOfLastBook - booksPerPage;
  const currentBooks = filteredBooks.slice(indexOfFirstBook, indexOfLastBook);
  const totalPages = Math.ceil(filteredBooks.length / booksPerPage);

  const renderPageNumbers = () => {
    const pageNumbers = [];
    const maxPagesToShow = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxPagesToShow / 2));
    let endPage = Math.min(totalPages, startPage + maxPagesToShow - 1);

    if (endPage - startPage + 1 < maxPagesToShow && totalPages > maxPagesToShow) {
      if (startPage === 1) {
        endPage = maxPagesToShow;
      } else if (endPage === totalPages) {
        startPage = totalPages - maxPagesToShow + 1;
      }
    }

    for (let i = startPage; i <= endPage; i++) {
      pageNumbers.push(i);
    }

    return pageNumbers.map((number) => (
      <li
        key={number}
        className={`page-item ${currentPage === number ? 'active' : ''}`}
      >
        <a
          className="page-link"
          onClick={() => setCurrentPage(number)}
          style={{ cursor: 'pointer' }}
        >
          {getUrduNumber(number)}
        </a>
      </li>
    ));
  };




  return (
    <div>
      <section className="pt-lg-5 pt-0">
        <div className="container">
          <div className="row align-items-center justify-content-center">
            <div className="col-12 col-lg-12">
              <div className="guiding-light pb-3 text-center">
                <h2
                  style={{
                    textAlign: 'right',
                    color: '#008B11',
                    fontSize: '20px',
                    fontWeight: '700',
                    lineHeight: 'normal',
                  }}
                >
                  عقائدِ اہل سنت پر مبنی مستند اسلامی کتب
                </h2>
                <p style={{ textAlign: 'right' }}>
                  قرآن، حدیث، فقہ، تصوف اور دیگر اسلامی موضوعات پر مستند کتابیں
                </p>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-12 d-lg-none mb-3">
              <button
                className="btn btn-outline-secondary w-100"
                onClick={toggleMobileMenu}
                style={{ direction: 'rtl' }}
              >
                <i className="fa fa-bars">&nbsp;</i> تمام دکھائیں
              </button>
            </div>

            <div className="col-12 col-lg-9" style={{ direction: 'rtl' }}>
              <div className="RightSideContent">
                <div className="tab-content" id="v-pills-tabContent">
                  <div className="tab-pane fade show active" role="tabpanel">
                    <ul
                      className="nav nav-tabs mb-4 mt-4 mt-lg-0"
                      id="home-category-tab"
                      role="tablist"
                    >
                      <li className="nav-item w-50">
                        <a
                          className={`nav-link by-author ${selectedType === 'Author' ? 'active' : ''
                            }`}
                          onClick={() => {
                            setSelectedType('Author');
                            setSelectedTab('All');
                            fatchAuthormaster();
                          }}
                          role="tab"
                          style={{ cursor: 'pointer' }}
                        >
                          <strong>مصنفین</strong>
                        </a>
                      </li>

                      <li className="nav-item w-50">
                        <a
                          className={`nav-link mx-0 by-category ${selectedType === 'Category' ? 'active' : ''
                            }`}
                          onClick={() => {
                            setSelectedType('Category');
                            setSelectedTab('All');
                            FatchBookMaster();
                          }}
                          role="tab"
                          style={{ cursor: 'pointer' }}
                        >
                          <strong>موضوعات</strong>
                        </a>
                      </li>
                    </ul>

                    <div
                      className="tab-content mt-3"
                      id="home-category-tabContent"
                    >
                      <div className="books_area">
                        {!isBookDetailsVisible && (
                          <div className="row mt-6">
                            {currentBooks.length > 0 ? (
                              currentBooks.map((book, index) => (
                                <div
                                  className="col-12 col-lg-4 mb-3"
                                  key={index}
                                >
                                  <article
                                    className="thumbnail1 mb-3 mt-3 tabmaincls"
                                    onClick={() => handleBookClick(book.mid)}
                                    style={{ cursor: 'pointer' }}
                                  >
                                    <a>
                                      <img
                                        src={`${ADMIN_BASE_URL}/${book.thumbnail}`}
                                        className="img-fluid"
                                        onError={handleImageError}
                                        alt={book.Title}
                                      />
                                    </a>
                                    <div className="caption text-right">
                                      <h6 className="pt-3" style={{ fontWeight: 700 }}>
                                      <strong>{getBookTitleName(book.Title).substring(0, 20)}...</strong>

                                      </h6>
                                      <p className="flex-text mb-0">
                                        <i
                                          className="fa fa-pencil"
                                          aria-hidden="true"
                                        >
                                          &nbsp;
                                        </i>{' '}
                                        <strong>{book.UrduName}</strong>
                                      </p>
                                      <span className="lang-txt">
                                        <i
                                          className="fa fa-language"
                                          aria-hidden="true"
                                        >
                                          &nbsp;
                                        </i>{' '}
                                        <strong>{getLanguageName(book.Language ?? '')}</strong>
                                      </span>
                                    </div>
                                  </article>
                                </div>
                              ))
                            ) : (
                              <p>کوئی کتابیں دستیاب نہیں ہیں۔</p>
                            )}
                          </div>
                        )}

                        {totalPages > 1 && !isBookDetailsVisible && (
                          <nav aria-label="Book page navigation" className="mt-4" style={{ direction: 'rtl' }}>
                            <ul className="pagination justify-content-center">
                              <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                                <a
                                  className="page-link"
                                  onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                                  style={{ cursor: 'pointer' }}
                                >
                                  پچھلا
                                </a>
                              </li>
                              {renderPageNumbers()}
                              <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                                <a
                                  className="page-link"
                                  onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                                  style={{ cursor: 'pointer' }}
                                >
                                  اگلا
                                </a>
                              </li>
                            </ul>
                          </nav>
                        )}


                        {isBookDetailsVisible && bookDetails && (
                           <div dir="rtl" style={{ textAlign: 'right' }}>
                        <div>
                            <div className="book-container1">
                              <img
                                className="book-thumbnail1"
                                src={`${ADMIN_BASE_URL}/${bookDetails.thumbnail}`}
                                alt="Book Thumbnail"
                                onError={handleImageError}
                              />

                              <div className="book-info1">
                                <div className="book-header1">
                                  <div className="book-title1 pt-3 pt-lg-0">
                                    {getBookTitleName(bookDetails?.Title)}
                                  </div>
                                  <div className="book-author1">
                                    مصنف: {bookDetails?.UrduName}
                                  </div>
                                </div>

                                <div className="action-buttons1">
                                  <a
                                    href={`${ADMIN_BASE_URL}/${bookDetails?.FileURL}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="action-button1"
                                  >
                                    <img
                                      className="icon1"
                                      src={icon1book.src}
                                      alt="Read Icon"
                                    />
                                    <span>پڑھیں</span>
                                  </a>

                                  {/* Changed onClick to pass fileUrl and title directly */}

                                  <a
                                    href={`https://admin.razvidaruliftabareilly.com/${bookDetails?.FileURL}`}
                                    download
                                    className="action-button1" style={{ background: 'green', color: 'white' }}
                                  >
                                    <img
                                      className="icon1"
                                      src={icon2book.src}
                                      alt="Download Icon"
                                    />
                                   <span>ڈاؤن لوڈ کریں</span>
                                  </a>
                                
                                </div>

                                <div className="book-meta1">
                                  <div>شائع کنندہ: {bookDetails?.Created_By}</div>
                                  <div>قسم: {bookDetails?.BookCategory}</div>
                                  <div>کل صفحات: {getUrduNumber(bookDetails?.TotalNoofPages || 0)}</div>
                                  <div>زبان: {getLanguageName(bookDetails?.Language)}</div>
                                </div>
                              </div>
                            </div>

                            <div className="description-title1">تفصیل:</div>
                            <div className="description-text1">
                              {bookDetails?.description ||
                                'اس کتاب کی تفصیل دستیاب نہیں ہے۔'}
                            </div>
                          </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div
              className={`col-12 col-lg-3 ${isMobileMenuOpen ? '' : 'd-none d-lg-block'
                }`}
              style={{ direction: 'rtl' }}
            >
              <div className="verticle-left">
                {selectedType === 'Author' ? (
                  <div
                    className="nav flex-column nav-pills"
                    id="v-pills-tab"
                    role="tablist"
                    aria-orientation="vertical"
                  >
                    <a
                      className={`nav-link ${selectedTab === 'All' ? 'active' : ''
                        }`}
                      onClick={() => handleTabClick('All')}
                      role="tab"
                      style={{ cursor: 'pointer' }}
                    >
                      تمام مصنفین
                    </a>

                    {AuthorMaster.length > 0 ? (
                      AuthorMaster.map((author) => (
                        <a
                          key={author.Mid}
                          className={`nav-link ${selectedTab === author.Name ? 'active' : ''
                            }`}
                          onClick={() => handleTabClick(author.Name)}
                          role="tab"
                          style={{ cursor: 'pointer' }}
                        >
                          {author.UrduName}
                        </a>
                      ))
                    ) : (
                      <p>اس وقت کوئی مصنف دستیاب نہیں ہے۔</p>
                    )}
                  </div>
                ) : (
                  <div
                    className="nav flex-column nav-pills text-right"
                    id="v-pills-tab"
                    role="tablist"
                    aria-orientation="vertical"
                  >
                    <a
                      className={`nav-link ${selectedTab === 'All' ? 'active' : ''
                        }`}
                      onClick={() => handleTabClick('All')}
                      role="tab"
                      style={{ cursor: 'pointer' }}
                    >
                      <strong>تمام کتب</strong>
                    </a>

                    {BookMaster.length > 0 ? (
                      BookMaster.map((BookM) => (
                        <a
                          key={BookM.MID}
                          className={`nav-link ${selectedTab === BookM.MID ? 'active' : ''
                            }`}
                          onClick={() => handleTabClick(BookM.MID)}
                          role="tab"
                          style={{ cursor: 'pointer' }}
                        >
                          <strong>{BookM.BookCategory_Urdu}</strong>
                        </a>
                      ))
                    ) : (
                      <p><strong>اس وقت کوئی کتاب دستیاب نہیں ہے۔</strong></p>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BookCont;
