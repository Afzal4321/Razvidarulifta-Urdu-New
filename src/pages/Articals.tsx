import Layout from '@/components/layouts/Layout';
import React, { useEffect, useState, useMemo } from 'react';
import { PageLatestArticleMain } from '@/services/Manage_services';
import { toast } from 'react-toastify';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faListAlt, faPencil } from '@fortawesome/free-solid-svg-icons';
import ArticalSlider from '@/components/Slider/ArticalSlider';

interface ArticleType {
  mid: string;
  thumbnail: string;
  Category: string;
  readtime: string;
  title: string;
  SubDescription: string;
}

const Articals = () => {
  const [articlesData, setArticlesData] = useState<ArticleType[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const articlesPerPage = 9;

  const fetchArticals = async () => {
    try {
      const response = await PageLatestArticleMain();
      if (response?.statusCode === 200) {
        setArticlesData(response.data);
      } else {
        toast.error('Failed to fetch articles.');
      }
    } catch (error) {
      console.error('Error fetching articles:', error);
      toast.error('Error fetching articles.');
    }
  };

  useEffect(() => {
    fetchArticals();
  }, []);

  const totalPages = Math.ceil(articlesData.length / articlesPerPage);
  const currentArticles = useMemo(() => {
    const startIndex = (currentPage - 1) * articlesPerPage;
    return articlesData.slice(startIndex, startIndex + articlesPerPage);
  }, [articlesData, currentPage]);

  const memoizedArticles = useMemo(() => {
    return currentArticles.map((article) => (
      <div className="col-12 col-lg-4 mb-4" key={article.mid}>
        <div className="artciles-box">
          <div className="thumbnail item bg-white" style={{ border: '1px solid #ccc' }}>
            <div className="latest-art-img position-relative artimgmain" style={{ minHeight: '250px', maxHeight: '250px' }}>
              <img
                src={`https://admin.razvidaruliftabareilly.com/Uploads/${article.thumbnail}`}
                className="img-fluid w-100"
                style={{ borderRadius: '7px' }}
                alt={article.title}
              />
              <div className="img-overlay-txt">
                <span>
                  <FontAwesomeIcon icon={faPencil} />{' '}
                  {article.Category.length > 10 ? article.Category.slice(0, 10) : article.Category}
                </span>
                <span>
                  <FontAwesomeIcon icon={faListAlt} /> {article.readtime} منٹ پڑھیں
                </span>
              </div>
            </div>
          </div>
          <div className="aticals-content">
            <div style={{ height: '95px', maxHeight: '95px' }}>
              <h6 style={{ marginTop: '6%', fontWeight: '800' }}>{article.title}</h6>
              <p>
                {article.SubDescription.length > 100
                  ? `${article.SubDescription.substring(0, 100)}...`
                  : article.SubDescription}
              </p>
            </div>
            <a href={`/ArticalDetails?mid=${article.mid}`} className="btn btn-readmore btn-block bg-white">
            مزید پڑھیں
            </a>
          </div>
        </div>
      </div>
    ));
  }, [currentArticles]);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <Layout>
      <div>
        <ArticalSlider />
        <section className="articles">
          <div className="container">
            <div className="row">
              <div className="col-12" style={{ direction: 'rtl', textAlign: 'right' }}>
                <h5
                  className="pt-4"
                  style={{
                    color: 'green',
                    fontSize: '26px',
                    fontWeight: '700',
                  
                  }}
                >
                  تازہ ترین مضامین
                </h5>
                <p>تازہ ترین مضامین دریافت کریں۔ باخبر اور متاثر رہیں۔</p>
              </div>

            </div>
            <div className="row">{memoizedArticles}</div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="row">
                <div className="col-12 d-flex justify-content-center my-4">
                  <nav>
                    <ul className="pagination">
                      <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                        <button className="page-link" onClick={() => handlePageChange(currentPage - 1)}>
                        پچھلا
                        </button>
                      </li>
                      {[...Array(totalPages)].map((_, index) => (
                        <li
                          key={index}
                          className={`page-item ${currentPage === index + 1 ? 'active' : ''}`}
                        >
                          <button className="page-link" onClick={() => handlePageChange(index + 1)}>
                            {index + 1}
                          </button>
                        </li>
                      ))}
                      <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                        <button className="page-link" onClick={() => handlePageChange(currentPage + 1)}>
                        اگلا
                        </button>
                      </li>
                    </ul>
                  </nav>
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Articals;
